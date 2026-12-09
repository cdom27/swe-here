import { AnchorHTMLAttributes } from "react";
import { sizeVariants, variantStyles } from "../lib/link-button-variants";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeVariants;
}

export const Link = ({
  className = "",
  variant = "primary",
  size = "base",
  children,
  ...props
}: LinkProps) => {
  const baseStyles =
    "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full transition-all duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950";

  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeVariants[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a {...props} className={classes}>
      {children}
    </a>
  );
};

export default Link;
