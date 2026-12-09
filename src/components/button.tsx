import { ButtonHTMLAttributes } from "react";
import { sizeVariants, variantStyles } from "../lib/link-button-variants";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeVariants;
}

export const Button = ({
  className = "",
  variant = "primary",
  size = "base",
  type = "button",
  children,
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full transition-all duration-150 motion-reduce:transition-none disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950";

  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeVariants[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button {...props} type={type} className={classes}>
      {children}
    </button>
  );
};

export default Button;
