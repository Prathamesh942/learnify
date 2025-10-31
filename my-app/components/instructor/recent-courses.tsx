import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  status: string;
  price: number;
  _count: {
    enrollments: number;
    chapters: number;
  };
}

interface RecentCoursesProps {
  courses: Course[];
}

export function RecentCourses({ courses }: RecentCoursesProps) {
  const recentCourses = courses.slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Courses</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/instructor/courses">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {recentCourses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No courses yet. Create your first course to get started!</p>
            <Button className="mt-4" asChild>
              <Link href="/instructor/courses/create">Create Course</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition"
              >
                <div className="space-y-1">
                  <h3 className="font-semibold">{course.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{course._count.chapters} chapters</span>
                    <span>•</span>
                    <span>{course._count.enrollments} students</span>
                    <span>•</span>
                    <span>{formatPrice(course.price)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={course.status === 'PUBLISHED' ? 'default' : 'secondary'}
                  >
                    {course.status}
                  </Badge>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/instructor/courses/${course.id}`}>Edit</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}