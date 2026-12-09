import { useEffect, useRef, useState } from "react";
import { useRouter } from "@void/react";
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
  const { path } = useRouter();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!isMenuOpen) return;

    firstMenuLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const isActiveRoute = (href: string) =>
    !href.startsWith("http") &&
    (path === href || (href !== "/" && path.startsWith(`${href}/`)));

  return (
    <header>
      {/*desktop*/}
      <div className="hidden lg:flex flex-row justify-between items-center p-4 sm:py-6 sm:px-12 xl:px-18 2xl:px-24">
        <a href="/" className="font-semibold">
          swe.here
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4"
        >
          <ul className="flex flex-row">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.isExternal ? "_blank" : "_self"}
                  rel={link.isExternal ? "noopener noreferrer" : undefined}
                  aria-label={
                    link.isExternal
                      ? `${link.label} (opens in a new tab)`
                      : undefined
                  }
                  aria-current={isActiveRoute(link.href) ? "page" : undefined}
                  className={
                    isActiveRoute(link.href) ? "text-stone-800 font-medium" : ""
                  }
                  variant="underline"
                  size="large"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex flex-row items-center gap-4">
            <li className="sm:col-span-2">
              <Link
                href="/sign-up"
                onClick={closeMenu}
                className="group w-full justify-normal"
                variant="secondary"
              >
                <span className="mr-auto">Create an account</span>

                <svg
                  aria-hidden="true"
                  focusable="false"
                  xmlns="http://www.w3.org/2000/svg"
                  width="68"
                  height="68"
                  viewBox="0 0.563 12.75 12.75"
                  className="size-3 stroke-stone-475 transition-all duration-150 motion-reduce:transition-none group-hover:stroke-stone-975 group-hover:translate-x-1.5"
                >
                  <path
                    d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                    transform="translate(0.75 0.75) scale(0.938)"
                    fill="none"
                  />
                </svg>
              </Link>
            </li>

            <li>
              <Link
                href="/sign-in"
                onClick={closeMenu}
                className="group w-full justify-normal"
              >
                <span className="mr-auto">Sign in</span>

                <svg
                  aria-hidden="true"
                  focusable="false"
                  xmlns="http://www.w3.org/2000/svg"
                  width="68"
                  height="68"
                  viewBox="0 0.563 12.75 12.75"
                  className="size-3 stroke-paper-100 transition-all duration-150 motion-reduce:transition-none group-hover:stroke-stone-100 group-hover:translate-x-1.5"
                >
                  <path
                    d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                    transform="translate(0.75 0.75) scale(0.938)"
                    fill="none"
                  />
                </svg>
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/*mobile header*/}
      <div className="flex flex-row items-center justify-between lg:hidden p-4">
        <a href="/" className="font-semibold">
          swe.here
        </a>

        <button
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          onClick={() => (isMenuOpen ? closeMenu() : setIsMenuOpen(true))}
          ref={menuButtonRef}
          className="group flex min-h-7 cursor-pointer items-center gap-1.75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
        >
          <div
            aria-hidden="true"
            className="relative h-2 w-5 shrink-0 transition-[width] duration-150 motion-reduce:transition-none group-active:w-4.5 group-hover:w-5.5"
          >
            <span
              className={`absolute left-0 top-1/2 h-px w-full bg-stone-825 transition-transform duration-150 motion-reduce:transition-none ${isMenuOpen ? "translate-y-0" : "-translate-y-0.75"}`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full bg-stone-825 transition-transform duration-150 motion-reduce:transition-none ${isMenuOpen ? "translate-y-0" : "translate-y-0.75"}`}
            />
          </div>
        </button>
      </div>

      {/*mobile menu*/}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`fixed inset-x-0 bottom-0 top-14 z-10 flex flex-col bg-paper-100 transition-[opacity,visibility] duration-150 motion-reduce:transition-none lg:hidden ${isMenuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`}
      >
        <nav
          aria-label="Mobile navigation"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-paper-550"
        >
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <a
                  ref={index === 0 ? firstMenuLinkRef : undefined}
                  href={link.href}
                  target={link.isExternal ? "_blank" : "_self"}
                  rel={link.isExternal ? "noopener noreferrer" : undefined}
                  aria-label={
                    link.isExternal
                      ? `${link.label} (opens in a new tab)`
                      : undefined
                  }
                  aria-current={isActiveRoute(link.href) ? "page" : undefined}
                  data-active={isActiveRoute(link.href) ? "true" : undefined}
                  onClick={closeMenu}
                  className={`group flex flex-row items-center justify-between border-b border-paper-550 py-4 pl-4 pr-6 opacity-0 transition-[opacity,transform] duration-300 hover:border-paper-725 motion-reduce:delay-0 motion-reduce:transition-none ${isMenuOpen ? `translate-y-0 opacity-100 ${menuLinkDelayClasses[index] ?? "delay-700"}` : "translate-y-2 opacity-0 delay-0"} ${isActiveRoute(link.href) ? "bg-paper-300" : ""}`}
                >
                  <span className="text-xl transition-transform duration-150 motion-reduce:transition-none group-hover:translate-x-1.5">
                    {link.label}
                  </span>

                  {link.isExternal ? (
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      xmlns="http://www.w3.org/2000/svg"
                      width="68"
                      height="68"
                      viewBox="0 0.563 12.75 12.75"
                      className="size-3 stroke-stone-475 transition-all duration-150 motion-reduce:transition-none group-hover:translate-x-1.5 group-hover:stroke-stone-975 group-hover:-translate-y-0.5"
                    >
                      <path
                        d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                        transform="translate(-2.09 6.27) rotate(-45) scale(0.938)"
                        fill="none"
                      />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      xmlns="http://www.w3.org/2000/svg"
                      width="68"
                      height="68"
                      viewBox="0 0.563 12.75 12.75"
                      className="size-3 stroke-stone-475 transition-all duration-150 motion-reduce:transition-none group-hover:stroke-stone-975 group-hover:translate-x-1.5"
                    >
                      <path
                        d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                        transform="translate(0.75 0.75) scale(0.938)"
                        fill="none"
                      />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sticky bottom-0 shrink-0 border-t border-paper-550 bg-paper-100 p-4">
          <nav aria-label="Account navigation">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <li className="sm:col-span-2">
                <Link
                  href="/sign-up"
                  onClick={closeMenu}
                  className="group w-full justify-normal"
                  variant="secondary"
                >
                  <span className="mr-auto">Create an account</span>

                  <svg
                    aria-hidden="true"
                    focusable="false"
                    xmlns="http://www.w3.org/2000/svg"
                    width="68"
                    height="68"
                    viewBox="0 0.563 12.75 12.75"
                    className="size-3 stroke-stone-475 transition-all duration-150 motion-reduce:transition-none group-hover:stroke-stone-975 group-hover:translate-x-1.5"
                  >
                    <path
                      d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                      transform="translate(0.75 0.75) scale(0.938)"
                      fill="none"
                    />
                  </svg>
                </Link>
              </li>

              <li>
                <Link
                  href="/sign-in"
                  onClick={closeMenu}
                  className="group w-full justify-normal"
                >
                  <span className="mr-auto">Sign in</span>

                  <svg
                    aria-hidden="true"
                    focusable="false"
                    xmlns="http://www.w3.org/2000/svg"
                    width="68"
                    height="68"
                    viewBox="0 0.563 12.75 12.75"
                    className="size-3 stroke-paper-100 transition-all duration-150 motion-reduce:transition-none group-hover:stroke-stone-100 group-hover:translate-x-1.5"
                  >
                    <path
                      d="M-0.6 6.597H11.793M5.597 12.793L11.793 6.597 5.597 0.4"
                      transform="translate(0.75 0.75) scale(0.938)"
                      fill="none"
                    />
                  </svg>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
