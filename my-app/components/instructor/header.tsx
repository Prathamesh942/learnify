'use client';

import { UserButton } from '@/components/user-button';
import { MobileSidebar } from '@/components/instructor/mobile-sidebar';

interface InstructorHeaderProps {
  instructor: {
    id: string;
    name?: string | null;
    email?: string | null;
    avatar?: string | null;
  };
}

export function InstructorHeader({ instructor }: InstructorHeaderProps) {
  return (
    <div className="p-4 border-b h-full flex items-center bg-white shadow-sm">
      <MobileSidebar />
      <div className="flex items-center ml-auto gap-x-4">
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium">{instructor.name}</p>
          <p className="text-xs text-muted-foreground">{instructor.email}</p>
        </div>
        <UserButton />
      </div>
    </div>
  );
}