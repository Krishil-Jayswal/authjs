import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { prisma } from "@/prisma";
import { OAuthType } from "./prisma/generated/enums";

function isOAuthProvider(x: string): x is OAuthType {
  return Object.values(OAuthType).includes(x as OAuthType);
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    signIn: async ({ profile, account, user }) => {
      if (!profile || !account) return false;

      const provider = account.provider.toUpperCase();

      if (!isOAuthProvider(provider)) {
        return false;
      }

      const u = await prisma.user.upsert({
        where: {
          oAuthType_oAuthId: {
            oAuthType: provider,
            oAuthId: account.providerAccountId,
          },
        },
        create: {
          email: profile.email!,
          name: profile.name!,
          picture: profile.picture!,
          oAuthType: provider,
          oAuthId: account.providerAccountId,
        },
        update: {
          name: profile.name!,
          picture: profile.picture as string,
        },
      });

      user.id = u.id;
      user.name = u.name;
      user.email = u.email;
      user.image = u.picture;

      return true;
    },

    jwt: ({ token, user }) => {
      if (user) {
        token.id = user.id;
      }
      return token;
    },

    session: ({ session, token }) => {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});
