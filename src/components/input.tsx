import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input = ({ className = "", ...props }: InputProps) => {
  const baseStyles =
    "w-full border-0 bg-transparent p-0 font-sans text-sm font-normal text-stone-950 placeholder:text-stone-425 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950";

  const classes = [baseStyles, className].filter(Boolean).join(" ");

  return <input {...props} className={classes} />;
};

export default Input;
