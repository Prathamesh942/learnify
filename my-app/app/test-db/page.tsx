import prisma from '@/lib/prisma';
import { getCourseWithDetails, getStudentEnrolledCourses } from '@/lib/db-helpers';

export default async function TestDbPage() {
  const instructors = await prisma.instructor.findMany();
  const students = await prisma.student.findMany();
  const courses = await prisma.course.findMany({
    include: {
      _count: {
        select: { chapters: true, enrollments: true },
      },
    },
  });

  // Test helper function
  const firstCourse = courses[0];
  const courseDetails = firstCourse
    ? await getCourseWithDetails(firstCourse.id)
    : null;

  const firstStudent = students[0];
  const enrolledCourses = firstStudent
    ? await getStudentEnrolledCourses(firstStudent.id)
    : [];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Database Test Page</h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Instructors ({instructors.length})</h2>
          <div className="grid gap-4">
            {instructors.map((instructor) => (
              <div key={instructor.id} className="border p-4 rounded-lg">
                <p className="font-semibold">{instructor.name}</p>
                <p className="text-sm text-gray-600">{instructor.email}</p>
                <p className="text-xs text-gray-500">Expertise: {instructor.expertise.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Students ({students.length})</h2>
          <div className="grid gap-4">
            {students.map((student) => (
              <div key={student.id} className="border p-4 rounded-lg">
                <p className="font-semibold">{student.name}</p>
                <p className="text-sm text-gray-600">{student.email}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Courses ({courses.length})</h2>
          <div className="grid gap-4">
            {courses.map((course) => (
              <div key={course.id} className="border p-4 rounded-lg">
                <p className="font-semibold">{course.name}</p>
                <p className="text-sm text-gray-600">{course.description}</p>
                <div className="flex gap-4 mt-2 text-sm">
                  <span>Price: ${course.price}</span>
                  <span>Rating: {course.rating}⭐</span>
                  <span>Chapters: {course._count.chapters}</span>
                  <span>Students: {course._count.enrollments}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {courseDetails && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Course Details Test</h2>
            <div className="border p-4 rounded-lg">
              <p className="font-semibold">{courseDetails.name}</p>
              <p className="text-sm">Instructor: {courseDetails.instructor.name}</p>
              <p className="text-sm">Chapters: {courseDetails.chapters.length}</p>
              <p className="text-sm">Reviews: {courseDetails.reviews.length}</p>
            </div>
          </section>
        )}

        {enrolledCourses.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Enrolled Courses Test</h2>
            <div className="grid gap-4">
              {enrolledCourses.map((enrollment) => (
                <div key={enrollment.id} className="border p-4 rounded-lg">
                  <p className="font-semibold">{enrollment.course.name}</p>
                  <p className="text-sm">
                    Progress: {enrollment.progressPercentage}% 
                    ({enrollment.completedChapters}/{enrollment.totalChapters} chapters)
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}