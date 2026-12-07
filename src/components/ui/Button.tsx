"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "whatsapp" | "outline" | "gold";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  external = false,
  type = "button",
  disabled = false,
  icon,
  ariaLabel,
}) => {
  const sizeClasses = {
    sm: "min-h-10 px-3.5 py-2 text-sm font-medium",
    md: "min-h-12 px-5 py-2.5 text-base font-semibold",
    lg: "min-h-13 px-6 py-3 text-base sm:text-lg font-semibold",
  };

  const variantClasses = {
    primary:
      "bg-primary text-background border border-primary hover:bg-primary-dark shadow-sm hover:shadow-md active:bg-primary-dark",
    secondary:
      "bg-surface text-primary border border-border hover:border-primary hover:bg-surface-muted active:bg-surface-muted",
    whatsapp:
      "bg-whatsapp text-white border border-whatsapp hover:bg-whatsapp-dark shadow-sm hover:shadow-md active:bg-whatsapp-dark",
    outline:
      "bg-transparent text-primary border border-primary hover:bg-primary/5 active:bg-primary/10",
    gold:
      "bg-accent-strong text-white border border-accent-strong hover:bg-primary-dark shadow-sm hover:shadow-md active:bg-primary-dark",
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href) {
    // tel:, mailto:, sms: and absolute URLs must not go through next/link.
    const isPlainAnchor = external || /^(https?:|tel:|mailto:|sms:)/i.test(href);

    if (isPlainAnchor) {
      const isHttp = /^https?:/i.test(href);
      return (
        <a
          href={href}
          target={isHttp ? "_blank" : undefined}
          rel={isHttp ? "noopener noreferrer" : undefined}
          className={combinedClasses}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
};
