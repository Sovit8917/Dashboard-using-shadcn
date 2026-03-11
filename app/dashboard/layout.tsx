import AuthGuard from "@/hocs/AuthGuard";
import { ReactNode } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";

const Layout = async ({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) => {
  const session = await auth.api.getSession({ headers: headers() });

  return (
    <AuthGuard>
      <div className="min-h-screen bg-muted/30">
        <Sidebar />
        <Navbar
          userName={session?.user?.name}
          userEmail={session?.user?.email}
        />
        <main className="ml-60 pt-14 min-h-screen">
          <div className="h-full">
            {children}
          </div>
        </main>
        {modal}
        <Toaster />
      </div>
    </AuthGuard>
  );
};

export default Layout;
