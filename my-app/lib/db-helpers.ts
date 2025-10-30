import prisma from '@/lib/prisma';
import { Prisma } from '@/lib/generated/prisma';

/**
 * Get course with all relations
 */
export async function getCourseWithDetails(courseId: string) {
  return await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      instructor: {
        select: {
          id: true,
          name: true,
          email: true,
          bio: true,
          avatar: true,
          expertise: true,
        },
      },
      chapters: {
        orderBy: { position: 'asc' },
        where: { isPublished: true },
      },
      reviews: {
        include: {
          student: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
      _count: {
        select: {
          enrollments: true,
          chapters: true,
        },
      },
    },
  });
}

/**
 * Get student's enrolled courses with progress
 */
export async function getStudentEnrolledCourses(studentId: string) {
  const enrollments = await prisma.enrollment.findMany({
    where: {
      studentId,
      status: 'ACTIVE',
    },
    include: {
      course: {
        include: {
          instructor: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          chapters: {
            where: { isPublished: true },
            select: { id: true },
          },
        },
      },
    },
  });

  // Calculate progress for each course
  const coursesWithProgress = await Promise.all(
    enrollments.map(async (enrollment) => {
      const totalChapters = enrollment.course.chapters.length;
      const completedChapters = await prisma.progress.count({
        where: {
          studentId,
          chapterId: {
            in: enrollment.course.chapters.map((ch) => ch.id),
          },
          isCompleted: true,
        },
      });

      const progressPercentage =
        totalChapters > 0 ? (completedChapters / totalChapters) * 100 : 0;

      return {
        ...enrollment,
        progressPercentage: Math.round(progressPercentage),
        completedChapters,
        totalChapters,
      };
    })
  );

  return coursesWithProgress;
}

/**
 * Get instructor's courses with stats
 */
export async function getInstructorCoursesWithStats(instructorId: string) {
  return await prisma.course.findMany({
    where: { instructorId },
    include: {
      _count: {
        select: {
          enrollments: true,
          chapters: true,
          reviews: true,
        },
      },
      chapters: {
        select: { id: true, isPublished: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Check if student is enrolled in course
 */
export async function isStudentEnrolled(
  studentId: string,
  courseId: string
) {
  const enrollment = await prisma.enrollment.findUnique({
    where: {
      studentId_courseId: {
        studentId,
        courseId,
      },
    },
  });

  return enrollment !== null && enrollment.status === 'ACTIVE';
}

/**
 * Get or create progress record
 */
export async function getOrCreateProgress(
  studentId: string,
  chapterId: string
) {
  let progress = await prisma.progress.findUnique({
    where: {
      studentId_chapterId: {
        studentId,
        chapterId,
      },
    },
  });

  if (!progress) {
    progress = await prisma.progress.create({
      data: {
        studentId,
        chapterId,
      },
    });
  }

  return progress;
}

/**
 * Update course rating based on reviews
 */
export async function updateCourseRating(courseId: string) {
  const reviews = await prisma.review.findMany({
    where: { courseId },
    select: { rating: true },
  });

  if (reviews.length === 0) {
    return;
  }

  const averageRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  await prisma.course.update({
    where: { id: courseId },
    data: { rating: Math.round(averageRating * 10) / 10 },
  });
}

/**
 * Get course statistics
 */
export async function getCourseStatistics(courseId: string) {
  const [
    enrollmentCount,
    completionCount,
    averageProgress,
    reviewStats,
  ] = await Promise.all([
    prisma.enrollment.count({
      where: { courseId, status: 'ACTIVE' },
    }),
    prisma.enrollment.count({
      where: { courseId, status: 'COMPLETED' },
    }),
    prisma.progress.aggregate({
      where: {
        chapter: { courseId },
      },
      _avg: {
        watchedDuration: true,
      },
    }),
    prisma.review.aggregate({
      where: { courseId },
      _avg: { rating: true },
      _count: true,
    }),
  ]);

  return {
    enrollmentCount,
    completionCount,
    averageProgress: averageProgress._avg.watchedDuration || 0,
    averageRating: reviewStats._avg.rating || 0,
    reviewCount: reviewStats._count,
  };
}