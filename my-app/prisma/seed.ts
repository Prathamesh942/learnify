import { PrismaClient } from '../lib/generated/prisma';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.progress.deleteMany();
  await prisma.review.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.chapter.deleteMany();
  await prisma.course.deleteMany();
  await prisma.instructor.deleteMany();
  await prisma.student.deleteMany();

  // Create Instructors
  const instructor1 = await prisma.instructor.create({
    data: {
      name: 'John Doe',
      email: 'john@instructor.com',
      password: await bcrypt.hash('password123', 10),
      bio: 'Senior Software Engineer with 10+ years of experience in web development.',
      expertise: ['JavaScript', 'React', 'Node.js', 'TypeScript'],
    },
  });

  const instructor2 = await prisma.instructor.create({
    data: {
      name: 'Jane Smith',
      email: 'jane@instructor.com',
      password: await bcrypt.hash('password123', 10),
      bio: 'Full-stack developer and UI/UX enthusiast.',
      expertise: ['Python', 'Django', 'Machine Learning', 'Data Science'],
    },
  });

  console.log('✅ Created instructors');

  // Create Students
  const student1 = await prisma.student.create({
    data: {
      name: 'Alice Johnson',
      email: 'alice@student.com',
      password: await bcrypt.hash('password123', 10),
    },
  });

  const student2 = await prisma.student.create({
    data: {
      name: 'Bob Williams',
      email: 'bob@student.com',
      password: await bcrypt.hash('password123', 10),
    },
  });

  console.log('✅ Created students');

  // Create Courses
  const course1 = await prisma.course.create({
    data: {
      name: 'Complete Next.js 14 Developer Course',
      description: 'Master Next.js 14 with App Router, Server Components, and more. Build production-ready applications from scratch.',
      price: 49.99,
      level: 'Intermediate',
      category: 'Web Development',
      status: 'PUBLISHED',
      rating: 4.8,
      totalStudents: 0,
      instructorId: instructor1.id,
      publishedAt: new Date(),
      chapters: {
        create: [
          {
            name: 'Introduction to Next.js 14',
            description: 'Learn the basics of Next.js and its new features',
            position: 1,
            duration: 600, // 10 minutes
            isFree: true,
            isPublished: true,
          },
          {
            name: 'App Router Deep Dive',
            description: 'Understanding the new App Router architecture',
            position: 2,
            duration: 1200, // 20 minutes
            isPublished: true,
          },
          {
            name: 'Server Components',
            description: 'Working with React Server Components',
            position: 3,
            duration: 900, // 15 minutes
            isPublished: true,
          },
          {
            name: 'Data Fetching Strategies',
            description: 'Learn different data fetching patterns',
            position: 4,
            duration: 1500, // 25 minutes
            isPublished: true,
          },
        ],
      },
    },
  });

  const course2 = await prisma.course.create({
    data: {
      name: 'React Fundamentals 2024',
      description: 'Learn React from scratch with hooks, context, and modern best practices.',
      price: 39.99,
      level: 'Beginner',
      category: 'Web Development',
      status: 'PUBLISHED',
      rating: 4.6,
      totalStudents: 0,
      instructorId: instructor1.id,
      publishedAt: new Date(),
      chapters: {
        create: [
          {
            name: 'Getting Started with React',
            description: 'Setup and first component',
            position: 1,
            duration: 480, // 8 minutes
            isFree: true,
            isPublished: true,
          },
          {
            name: 'Understanding JSX',
            description: 'Deep dive into JSX syntax',
            position: 2,
            duration: 720, // 12 minutes
            isPublished: true,
          },
          {
            name: 'React Hooks',
            description: 'useState, useEffect, and more',
            position: 3,
            duration: 1800, // 30 minutes
            isPublished: true,
          },
        ],
      },
    },
  });

  const course3 = await prisma.course.create({
    data: {
      name: 'Python for Data Science',
      description: 'Complete guide to Python programming for data analysis and machine learning.',
      price: 59.99,
      level: 'Intermediate',
      category: 'Data Science',
      status: 'PUBLISHED',
      rating: 4.9,
      totalStudents: 0,
      instructorId: instructor2.id,
      publishedAt: new Date(),
      chapters: {
        create: [
          {
            name: 'Python Basics',
            description: 'Introduction to Python programming',
            position: 1,
            duration: 900, // 15 minutes
            isFree: true,
            isPublished: true,
          },
          {
            name: 'NumPy and Pandas',
            description: 'Data manipulation with Python libraries',
            position: 2,
            duration: 2400, // 40 minutes
            isPublished: true,
          },
        ],
      },
    },
  });

  console.log('✅ Created courses with chapters');

  // Create Enrollments
  const enrollment1 = await prisma.enrollment.create({
    data: {
      studentId: student1.id,
      courseId: course1.id,
      status: 'ACTIVE',
      isPaid: true,
      paidAmount: 49.99,
    },
  });

  const enrollment2 = await prisma.enrollment.create({
    data: {
      studentId: student1.id,
      courseId: course2.id,
      status: 'ACTIVE',
      isPaid: true,
      paidAmount: 39.99,
    },
  });

  const enrollment3 = await prisma.enrollment.create({
    data: {
      studentId: student2.id,
      courseId: course1.id,
      status: 'ACTIVE',
      isPaid: true,
      paidAmount: 49.99,
    },
  });

  console.log('✅ Created enrollments');

  // Create Progress
  const chapters1 = await prisma.chapter.findMany({
    where: { courseId: course1.id },
    orderBy: { position: 'asc' },
  });

  await prisma.progress.create({
    data: {
      studentId: student1.id,
      chapterId: chapters1[0].id,
      isCompleted: true,
      watchedDuration: chapters1[0].duration || 0,
      lastPosition: chapters1[0].duration || 0,
      completedAt: new Date(),
    },
  });

  await prisma.progress.create({
    data: {
      studentId: student1.id,
      chapterId: chapters1[1].id,
      isCompleted: false,
      watchedDuration: 300,
      lastPosition: 300,
    },
  });

  console.log('✅ Created progress records');

  // Create Reviews
  await prisma.review.create({
    data: {
      studentId: student1.id,
      courseId: course1.id,
      rating: 5,
      comment: 'Excellent course! Very comprehensive and well-explained.',
    },
  });

  await prisma.review.create({
    data: {
      studentId: student2.id,
      courseId: course1.id,
      rating: 4,
      comment: 'Great content, but could use more practical examples.',
    },
  });

  console.log('✅ Created reviews');

  // Update course stats
  await prisma.course.update({
    where: { id: course1.id },
    data: { totalStudents: 2 },
  });

  await prisma.course.update({
    where: { id: course2.id },
    data: { totalStudents: 1 },
  });

  console.log('✅ Updated course statistics');

  console.log('🎉 Database seeding completed!');
  console.log('\n📝 Test Credentials:');
  console.log('Instructor: john@instructor.com / password123');
  console.log('Instructor: jane@instructor.com / password123');
  console.log('Student: alice@student.com / password123');
  console.log('Student: bob@student.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });