function Header() {
  type navLink = {
    href: string;
    label: string;
    isExternal: boolean;
  };

  const navLinks: navLink[] = [
    { href: "/", label: "Home", isExternal: false },
    { href: "/about", label: "About", isExternal: false },
    { href: "https://swe.cd", label: "swe.cd", isExternal: true },
  ];

  return (
    <header>
      {/*desktop*/}
      <div className="flex flex-row justify-between">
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
    </header>
  );
}

export default Header;
