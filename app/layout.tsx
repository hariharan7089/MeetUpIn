import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "react-datepicker/dist/react-datepicker.css";

import { Toaster } from "@/components/ui/toaster";
import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export const metadata: Metadata = siteConfig;

const AppLayout = ({ children }: Readonly<PropsWithChildren>) => {
  return (
    <ClerkProvider
      afterSignOutUrl="/sign-in"
      localization={{
        signIn: {
          start: {
            title: "Welcome back",
            subtitle: "Sign in to continue to MeetUpIn",
          },
        },
        signUp: {
          start: {
            title: "Create your account",
            subtitle: "Free forever. Start meeting in seconds.",
          },
        },
      }}
      appearance={{
        layout: {
          socialButtonsVariant: "blockButton",
          socialButtonsPlacement: "top",
        },
        variables: {
          colorPrimary: "#1A73E8",
          colorText: "#202124",
          colorTextSecondary: "#5F6368",
          colorBackground: "#FFFFFF",
          colorInputBackground: "#FFFFFF",
          colorInputText: "#202124",
          colorDanger: "#D93025",
          borderRadius: "0.75rem",
          fontFamily: "inherit",
          fontSize: "0.9375rem",
        },
        elements: {
          rootBox: "w-full",
          // Clerk's card has a -1px side margin and its box clips overflow, which cut
          // off the right border of buttons/inputs and their focus rings.
          cardBox: "w-full max-w-none shadow-none border-0 rounded-none !overflow-visible",
          card: "shadow-none border-0 !mx-0 w-full px-1 py-2 bg-transparent",
          header: "items-start text-left gap-1 mb-2",
          headerTitle: "text-[32px] font-semibold tracking-tight text-[#0F172A]",
          headerSubtitle: "text-[15px] text-[#64748B]",
          logoBox: "hidden",
          socialButtonsRoot: "w-full",
          socialButtons: "!flex !flex-col gap-2.5",
          socialButtonsBlockButton:
            "h-12 w-full rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-px hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:shadow-[0_4px_12px_-4px_rgba(15,23,42,0.12)]",
          socialButtonsBlockButtonText: "text-[15px] font-medium text-[#0F172A]",
          dividerLine: "bg-[#E2E8F0]",
          dividerText: "text-xs uppercase tracking-wider text-[#94A3B8]",
          formFieldLabel: "text-sm font-medium text-[#334155]",
          formFieldInput:
            "h-12 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[15px] shadow-none transition focus:border-[#1A73E8] focus:bg-white focus:ring-4 focus:ring-[#1A73E8]/10",
          formButtonPrimary:
            "h-12 rounded-xl bg-gradient-to-r from-[#1A73E8] to-[#7C5CFF] text-[15px] font-semibold normal-case shadow-[0_8px_24px_-8px_rgba(26,115,232,0.6)] transition-all hover:-translate-y-px hover:shadow-[0_12px_28px_-8px_rgba(124,92,255,0.6)]",
          footer: "bg-none bg-transparent px-0",
          footerAction: "hidden",
          footerActionLink: "font-medium text-[#1A73E8]",
          userButtonAvatarBox: "size-9",
        },
      }}
    >
      <html lang="en">
        <body className={cn("bg-white text-ink", inter.className)}>
          {children}
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
};

export default AppLayout;
