import { requireInstructor } from '@/lib/auth-helpers';
import { InstructorSidebar } from '@/components/instructor/sidebar';
import { InstructorHeader } from '@/components/instructor/header';

export default async function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This automatically redirects if not an instructor
  const instructor = await requireInstructor();

  return (
    <div className="h-full">
      <div className="h-[80px] md:pl-56 fixed inset-y-0 w-full z-50">
        <InstructorHeader instructor={instructor} />
      </div>
      <div className="hidden md:flex h-full w-56 flex-col fixed inset-y-0 z-50">
        <InstructorSidebar />
      </div>
      <main className="md:pl-56 pt-[80px] h-full">
        {children}
      </main>
    </div>
  );
}