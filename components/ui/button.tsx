import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonBaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

type ButtonAsLinkProps = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonAsButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const variants = {
  primary:
    "border-transparent bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_16px_40px_var(--accent-shadow)] hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]",
  secondary:
    "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--accent)]",
  ghost: "border-transparent bg-transparent text-[var(--muted)] hover:text-[var(--text)]",
};

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-[8px] border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const anchorProps = props as ButtonAsLinkProps;

    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonAsButtonProps;

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
