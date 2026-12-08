import Link from "next/link";
import { cn } from "@/lib/cn";

/*
  Button with styles from styles/buttons.css.

  - With `href` it renders a link (<Link />).
  - Without `href` it renders a <button>.

  Variants: "primary" (default), "outline".

  Usage:
    <Button href="/contact">Contact us</Button>
    <Button variant="outline" onClick={handleClick}>Cancel</Button>
    <Button type="submit">Send</Button>
*/
const variantClasses = {
  primary: "btn-primary",
  outline: "btn-outline",
};

export default function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}) {
  const classes = cn("btn", variantClasses[variant], className);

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
