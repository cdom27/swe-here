import type { NavLink } from "../types/navigation";

export const navLinks: NavLink[] = [
  { href: "/", label: "Find Roles", isExternal: false },
  { href: "/companies", label: "Companies", isExternal: false },
  { href: "/salary-trends", label: "Salary Data", isExternal: false },
  { href: "https://swe.cd", label: "Swe.cd", isExternal: true },
];
