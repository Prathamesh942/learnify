import { Course, Chapter, Instructor, Student } from '@/lib/generated/prisma/client';

/**
 * User roles
 */
export enum UserRole {
  INSTRUCTOR = 'instructor',
  STUDENT = 'student',
}

/**
 * Extended types with relations
 */
export type CourseWithRelations = Course & {
  instructor: Instructor;
  chapters: Chapter[];
  _count?: {
    students: number;
    chapters: number;
  };
};

export type InstructorWithCourses = Instructor & {
  courses: Course[];
};

export type StudentWithCourses = Student & {
  courses: Course[];
};

/**
 * API response types
 */
export type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

/**
 * Pagination types
 */
export type PaginationParams = {
  page: number;
  limit: number;
};

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

/**
 * Filter types
 */
export type CourseFilters = {
  search?: string;
  instructorId?: string;
  minRating?: number;
  sortBy?: 'rating' | 'name' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
};