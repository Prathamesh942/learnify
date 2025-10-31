import { auth } from "@/auth"
import { redirect } from 'next/navigation';
import { UserRole } from '@/types';
import { AuthenticationError, AuthorizationError } from '@/lib/errors';

/**
 * Get current session (server-side)
 */
export async function getCurrentSession() {
  return await auth();
}

/**
 * Get current user or throw error
 */
export async function getCurrentUser() {
  const session = await getCurrentSession();
  
  if (!session || !session.user) {
    throw new AuthenticationError('Not authenticated');
  }
  
  return session.user;
}

/**
 * Require authentication
 */
export async function requireAuth() {
  const session = await getCurrentSession();
  
  if (!session || !session.user) {
    redirect('/sign-in');
  }
  
  return session.user;
}

/**
 * Require specific role
 */
export async function requireRole(role: UserRole) {
  const user = await requireAuth();
  
  if (user.role !== role) {
    throw new AuthorizationError(`${role} access required`);
  }
  
  return user;
}

/**
 * Require instructor role
 */
export async function requireInstructor() {
  return await requireRole(UserRole.INSTRUCTOR);
}

/**
 * Require student role
 */
export async function requireStudent() {
  return await requireRole(UserRole.STUDENT);
}

/**
 * Check if user has role
 */
export async function hasRole(role: UserRole): Promise<boolean> {
  const session = await getCurrentSession();
  return session?.user?.role === role;
}

/**
 * Get user by ID with role check
 */
export async function getUserById(userId: string, role: UserRole) {
  const prisma = (await import('@/lib/prisma')).default;
  
  if (role === UserRole.INSTRUCTOR) {
    return await prisma.instructor.findUnique({
      where: { id: userId },
    });
  } else {
    return await prisma.student.findUnique({
      where: { id: userId },
    });
  }
}