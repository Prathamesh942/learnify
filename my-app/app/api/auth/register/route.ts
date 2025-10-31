import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import { successResponse, errorResponse } from '@/lib/api-response';
import { z,ZodError } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['student', 'instructor']),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = registerSchema.parse(body);

    const { name, email, password, role } = validatedData;

    // Check if user already exists
    if (role === 'instructor') {
      const existingInstructor = await prisma.instructor.findUnique({
        where: { email },
      });

      if (existingInstructor) {
        return errorResponse('Email already registered', 409);
      }
    } else {
      const existingStudent = await prisma.student.findUnique({
        where: { email },
      });

      if (existingStudent) {
        return errorResponse('Email already registered', 409);
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    if (role === 'instructor') {
      const instructor = await prisma.instructor.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      return successResponse(
        { id: instructor.id, email: instructor.email },
        'Instructor account created successfully',
        201
      );
    } else {
      const student = await prisma.student.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      return successResponse(
        { id: student.id, email: student.email },
        'Student account created successfully',
        201
      );
    }
  } catch (error) {
    if (error instanceof ZodError) {
      return errorResponse('Invalid input data', 400, error.issues);
    }

    console.error('Registration error:', error);
    return errorResponse('Registration failed', 500);
  }
}