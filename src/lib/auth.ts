import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any, // Type cast for NextAuth v4 vs PrismaAdapter v5 compatibility
  secret: process.env.NEXTAUTH_SECRET || 'link2whatsapp-fallback-secret-production-12345',
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 Days
  },
  pages: {
    signIn: '/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Missing credentials');
        }

        // The browser sees this message, so it must not carry database details.
        const user = await prisma.user.findUnique({ where: { email: credentials.email } }).catch((error) => {
          console.error('Database problem during sign-in:', error);
          throw new Error('Service unavailable');
        });

        if (!user || !user.password) {
          throw new Error('Invalid email or password');
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);

        if (!isValid) {
          throw new Error('Invalid email or password');
        }

        if (!user.isActive) {
          throw new Error('Account blocked');
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        };
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        (session.user as any).id = token.sub;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        return token;
      }
      // Ends the session of a client who is blocked while signed in. A database
      // problem must not sign everyone out, so only a definite answer counts.
      const account = await prisma.user
        .findUnique({ where: { id: token.sub ?? '' }, select: { isActive: true } })
        .catch(() => undefined);
      if (account === null || account?.isActive === false) throw new Error('Account blocked or deleted');
      return token;
    },
  },
};
