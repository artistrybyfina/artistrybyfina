import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "../WhatsAppButton";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-poppins relative">
      <Navbar />
      <main className="pt-24">{children}</main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default Layout;
