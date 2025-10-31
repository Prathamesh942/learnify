import { NextRequest } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth-helpers';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
} from '@/lib/api-response';
import { createCourseSchema } from '@/lib/validations/course';
import { z } from 'zod';

export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const user = await getCurrentUser();
    
    if (!user || user.role !== 'instructor') {
      return unauthorizedResponse('Instructor access required');
    }

    const body = await req.json();
    const validatedData = createCourseSchema.parse(body);

    // Create course
    const course = await prisma.course.create({
      data: {
        name: validatedData.name,
        description: validatedData.description,
        price: validatedData.price,
        level: validatedData.level,
        category: validatedData.category,
        language: validatedData.language || 'English',
        instructorId: user.id,
        status: 'DRAFT',
      },
    });

    return successResponse(course, 'Course created successfully', 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse('Invalid input data', 400, error.issues);
    }

    console.error('Create course error:', error);
    return errorResponse('Failed to create course', 500);
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user || user.role !== 'instructor') {
      return unauthorizedResponse('Instructor access required');
    }

    const courses = await prisma.course.findMany({
      where: { instructorId: user.id },
      include: {
        _count: {
          select: {
            chapters: true,
            enrollments: true,
            reviews: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return successResponse(courses);
  } catch (error) {
    console.error('Get courses error:', error);
    return errorResponse('Failed to fetch courses', 500);
  }
}