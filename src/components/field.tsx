import { HTMLAttributes, ReactNode } from "react";

interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  htmlFor: string;
  label: ReactNode;
}

export const Field = ({
  children,
  className = "",
  htmlFor,
  label,
  ...props
}: FieldProps) => {
  const baseStyles =
    "group flex flex-col gap-1.5 rounded-xl border border-stone-100 bg-paper-75 p-3 transition-all duration-150 motion-reduce:transition-none hover:border-stone-300 focus-within:border-stone-300 focus-within:bg-paper-100 focus-within:ring-2 focus-within:ring-stone-100";

  const classes = [baseStyles, className].filter(Boolean).join(" ");

  return (
    <div {...props} className={classes}>
      <label
        htmlFor={htmlFor}
        className="font-mono text-[10px] leading-3 font-medium tracking-widest text-stone-600 transition-all duration-150 motion-reduce:transition-none group-active-within:tracking-[.125em] group-focus-within:tracking-[.125em]"
      >
        {label}
      </label>
      {children}
    </div>
  );
};

export default Field;
