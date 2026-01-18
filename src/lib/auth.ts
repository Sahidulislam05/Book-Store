import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import UserModel from "@/models/User";
import { User } from "@/types";

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    // Google Sign-In
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    // Email + Password
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        await connectDB();

        const user = await UserModel.findOne({
          email: credentials.email,
        }).select("+password");

        if (!user || !user.password) {
          throw new Error("Invalid credentials");
        }

        const isPasswordCorrect = await bcrypt.compare(
          credentials.password as string,
          user.password,
        );

        if (!isPasswordCorrect) {
          throw new Error("Invalid credentials");
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
        } as User;
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    // Google Sign-In or Credentials signIn
    async signIn({ user, account }) {
      // Only handle Google sign-in
      if (account?.provider === "google") {
        try {
          await connectDB();

          if (!user.email) {
            throw new Error("Google account has no email");
          }

          const existingUser = await UserModel.findOne({ email: user.email });

          if (!existingUser) {
            await UserModel.create({
              name: user.name ?? "User",
              email: user.email,
              image: user.image ?? "",
              authProviderId: user.id,
            });
          }

          return true;
        } catch (error) {
          console.error("Error saving user to DB:", error);
          return false;
        }
      }

      return true;
    },

    // JWT callback
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as User)._id ?? (user as any).id;
      }
      return token;
    },

    // Session callback
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.AUTH_SECRET,
});
