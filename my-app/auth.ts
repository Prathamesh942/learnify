import NextAuth from "next-auth"
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import { UserRole } from '@/types';

export const { auth, handlers, signIn, signOut } = NextAuth( {
  providers: [
    CredentialsProvider({
      id: 'instructor-login',
      name: 'Instructor Login',
      credentials: {
        email : { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string;
          password: string;
        };
      
        if (!email || !password) {
          throw new Error('Email and password required');
        }
      
        const instructor = await prisma.instructor.findUnique({
          where: { email },
        });
      
        if (!instructor) {
          throw new Error('Invalid credentials');
        }
      
        const isPasswordValid = await bcrypt.compare(password, instructor.password);
        if (!isPasswordValid) throw new Error('Invalid credentials');
      
        return {
          id: instructor.id,
          email: instructor.email,
          name: instructor.name,
          role: UserRole.INSTRUCTOR,
          avatar: instructor.avatar,
        };
      }
    }),
    CredentialsProvider({
      id: 'student-login',
      name: 'Student Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const {email, password} = credentials as {
          email : string,
          password : string
        }
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required');
        }

        const student = await prisma.student.findUnique({
          where: { email },
        });

        if (!student) {
          throw new Error('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(
          password,
          student.password
        );

        if (!isPasswordValid) {
          throw new Error('Invalid credentials');
        }

        return {
          id: student.id,
          email: student.email,
          name: student.name,
          role: UserRole.STUDENT,
          avatar: student.avatar,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.avatar = user.avatar;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
        session.user.avatar = token.avatar as string | null;
      }
      return session;
    },
  },
  pages: {
    signIn: '/sign-in',
    error: '/sign-in',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
});