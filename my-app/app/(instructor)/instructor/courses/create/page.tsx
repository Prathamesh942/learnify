import { requireInstructor } from '@/lib/auth-helpers';
import { CreateCourseForm } from '@/components/instructor/create-course-form';

export default async function CreateCoursePage() {
  const instructor = await requireInstructor();

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Create New Course</h1>
        <p className="text-muted-foreground">
          Fill in the details below to create your course. You can add chapters later.
        </p>
      </div>

      <CreateCourseForm instructorId={instructor.id} />
    </div>
  );
}