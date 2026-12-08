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
  ...props
}: LinkProps) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full gap-1.5 hover:cursor-pointer transition-all duration-150";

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
      {props.children}
    </a>
  );
};

export default Link;
