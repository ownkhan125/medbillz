import Link from "next/link";
import { cn } from "@/lib/cn";

/*
  Button with styles from styles/buttons.css.

  - With `href` it renders a link (<Link />).
  - Without `href` it renders a <button>.

  Variants: "primary" (default, navy), "accent" (lime),
            "outline" (light backgrounds), "inverse" (dark backgrounds).
  Sizes:    "md" (default), "sm".

  Usage:
    <Button href="/contact">Contact us</Button>
    <Button variant="accent" size="sm">Request audit</Button>
    <Button type="submit">Send</Button>
*/
const variantClasses = {
  primary: "btn-primary",
  accent: "btn-accent",
  outline: "btn-outline",
  inverse: "btn-inverse",
};

const sizeClasses = {
  md: "",
  sm: "btn-sm",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  const classes = cn(
    "btn",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
