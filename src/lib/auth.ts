import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import UserModel from "@/models/User";

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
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
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          const { name, email, image } = user;
          await connectDB();

          const existingUser = await UserModel.findOne({ email });

          if (!existingUser) {
            await UserModel.create({
              name,
              email,
              image,
              authProviderId: user.id,
            });
          }
          return true;
        } catch (error) {
          console.log("Error saving user to DB", error);
          return false;
        }
      }
      return true;
    },

    async jwt({ token, user }) {
      if (user) {
      }
      return token;
    },
  },
  pages: { signIn: "/login" },
  secret: process.env.AUTH_SECRET,
});
