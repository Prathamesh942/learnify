import prisma from '@/lib/prisma';
import { cn, formatDate } from '@/lib/utils';

export default async function Home() {
  // Test database connection
  const instructorCount = await prisma.instructor.count();
  
  return (
    <div className={cn("min-h-screen p-8", "bg-background")}>
      <h1 className="text-4xl font-bold">Learnify LMS</h1>
      <p className="mt-4">Database connected! Instructors: {instructorCount}</p>
      <p className="mt-2">Today: {formatDate(new Date())}</p>
    </div>
  );
}