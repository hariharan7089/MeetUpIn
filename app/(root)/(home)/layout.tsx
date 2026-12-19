import type { PropsWithChildren } from "react";

import { Copyright } from "@/components/copyright";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

const HomeLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="app-surface min-h-screen">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex min-h-screen min-w-0 flex-1 flex-col px-5 pb-10 pt-24 sm:px-8 lg:px-12">
          <div className="mx-auto w-full max-w-6xl animate-fade-up">{children}</div>

          <footer className="mx-auto mt-auto w-full max-w-6xl pt-12">
            <Copyright />
          </footer>
        </main>
      </div>
    </div>
  );
};

export default HomeLayout;
