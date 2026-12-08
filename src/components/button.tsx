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
  ...props
}: ButtonProps) => {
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
    <button {...props} className={classes}>
      {props.children}
    </button>
  );
};

export default Button;
