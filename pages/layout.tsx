import { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <header className="flex flex-row justify-between">
        <a href="/">swe here</a>

        <nav>
          <a href="/about">about</a>
        </nav>
      </header>

      <main>{children}</main>

      <footer>
        <p>&copy; {new Date().getFullYear()} swe here</p>
      </footer>
    </>
  );
}

export default AppLayout;
