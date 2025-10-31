import { requireInstructor } from '@/lib/auth-helpers';
import { getInstructorCoursesWithStats } from '@/lib/db-helpers';
import { DashboardStats } from '@/components/instructor/dashboard-stats';
import { RecentCourses } from '@/components/instructor/recent-courses';

export default async function InstructorDashboard() {
  const instructor = await requireInstructor();
  const courses = await getInstructorCoursesWithStats(instructor.id);

  // Calculate statistics
  const totalCourses = courses.length;
  const publishedCourses = courses.filter(c => c.status === 'PUBLISHED').length;
  const totalStudents = courses.reduce((acc, course) => acc + course._count.enrollments, 0);
  const totalRevenue = courses.reduce((acc, course) => {
    return acc + (course.price * course._count.enrollments);
  }, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {instructor.name}! Here's what's happening with your courses.
        </p>
      </div>

      <DashboardStats
        totalCourses={totalCourses}
        publishedCourses={publishedCourses}
        totalStudents={totalStudents}
        totalRevenue={totalRevenue}
      />

      <RecentCourses courses={courses} />
    </div>
  );
}