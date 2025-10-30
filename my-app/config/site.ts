export const siteConfig = {
  name: 'Learnify',
  description: 'A modern Learning Management System',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  links: {
    github: 'https://github.com/prathamesh942/learnify',
  },
  author: {
    name: 'Prathamesh khetre',
    url: 'https://yourwebsite.com',
  },
};

export const navConfig = {
  instructor: [
    {
      title: 'Dashboard',
      href: '/instructor',
    },
    {
      title: 'Courses',
      href: '/instructor/courses',
    },
    {
      title: 'Analytics',
      href: '/instructor/analytics',
    },
  ],
  student: [
    {
      title: 'Browse Courses',
      href: '/student/courses',
    },
    {
      title: 'My Courses',
      href: '/student/enrolled',
    },
    {
      title: 'Progress',
      href: '/student/progress',
    },
  ],
};