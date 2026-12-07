import { ReactNode } from "react";
import Header from "../src/components/navigation/header";

interface AppLayoutProps {
  children: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <Header />

      <main className="min-h-screen scroll-smooth">{children}</main>

      <footer>
        <p>&copy; {new Date().getFullYear()} swe here</p>
      </footer>
    </>
  );
}

export default AppLayout;
