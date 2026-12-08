import { useState } from "react";
import { navLinks } from "../../config/navigation";
import Link from "../link";

const menuLinkDelayClasses = [
  "delay-100",
  "delay-200",
  "delay-300",
  "delay-400",
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      {/*desktop*/}
      <div className="hidden md:flex flex-row justify-between p-4">
        <a href="/">swe.here</a>
        <nav>
          <ul className="flex flex-row gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.isExternal ? "_blank" : "_self"}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/*mobile header*/}
      <div className="flex flex-row items-center justify-between md:hidden p-4">
        <a href="/">swe.here</a>

        <button
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="group flex min-h-7 items-center gap-1.75 hover:cursor-pointer"
        >
          <div
            aria-hidden="true"
            className="relative h-2 w-5 shrink-0 transition-[width] duration-150 group-active:w-4.5 group-hover:w-5.5"
          >
            <span
              className={`absolute left-0 top-1/2 h-px w-full bg-stone-825 transition-transform duration-150 ${isMenuOpen ? "translate-y-0" : "-translate-y-0.75"}`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full bg-stone-825 transition-transform duration-150 ${isMenuOpen ? "translate-y-0" : "translate-y-0.75"}`}
            />
          </div>
        </button>
      </div>

      {/*mobile menu*/}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-x-0 bottom-0 top-14 z-10 flex flex-col bg-paper-100 transition-opacity duration-150 md:hidden ${isMenuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`}
      >
        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 border-t border-paper-550">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target={link.isExternal ? "_blank" : "_self"}
              rel={link.isExternal ? "noreferrer" : undefined}
              onClick={() => setIsMenuOpen(false)}
              className={`group flex flex-row justify-between items-center py-4 pr-2 border-b border-paper-550 hover:border-paper-725 opacity-0 translate-y-2 transition-[opacity,transform] duration-300 motion-reduce:transition-none motion-reduce:delay-0 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"} ${isMenuOpen ? (menuLinkDelayClasses[index] ?? "delay-700") : "delay-0"}`}
            >
              <span className="text-xl group-hover:translate-x-1.5 transition-transform duration-150">
                {link.label}
              </span>

              {link.isExternal ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="68"
                  height="68"
                  viewBox="0 0.563 12.75 12.75"
                  className="size-3 stroke-stone-475 group-hover:translate-x-1.5 group-hover:stroke-stone-975 group-hover:-translate-y-0.5 transition-all duration-150"
                >
                  <path
                    d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                    transform="translate(-2.09 6.27) rotate(-45) scale(0.938)"
                    fill="none"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="68"
                  height="68"
                  viewBox="0 0.563 12.75 12.75"
                  className="size-3 stroke-stone-475 group-hover:stroke-stone-975 group-hover:translate-x-1.5 transition-all duration-150"
                >
                  <path
                    d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                    transform="translate(0.75 0.75) scale(0.938)"
                    fill="none"
                  />
                </svg>
              )}
            </a>
          ))}
        </nav>

        <div className="sticky bottom-0 shrink-0 border-t border-paper-550 bg-paper-100 px-4 pb-4">
          <a
            href="/register"
            onClick={() => setIsMenuOpen(false)}
            className="group flex flex-row justify-center gap-2.5 items-center py-4 pr-2"
          >
            <span className="text-sm underline underline-offset-4 decoration-paper-100 group-hover:decoration-stone-975 transition-colors duration-150">
              Create an account
            </span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="68"
              height="68"
              viewBox="0 0.563 12.75 12.75"
              className="size-3 stroke-stone-475 group-hover:stroke-stone-975 group-hover:translate-x-1.5 transition-all duration-150"
            >
              <path
                d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                transform="translate(0.75 0.75) scale(0.938)"
                fill="none"
              />
            </svg>
          </a>

          <Link href="/sign-in" className="group w-full justify-normal">
            <span className="mr-auto">Sign in</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="68"
              height="68"
              viewBox="0 0.563 12.75 12.75"
              className="size-3 stroke-paper-100 group-hover:stroke-stone-100 group-hover:translate-x-1.5 transition-all duration-150"
            >
              <path
                d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                transform="translate(0.75 0.75) scale(0.938)"
                fill="none"
              />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
