import "./Button.css";
import { ComponentPropsWithoutRef, ElementType } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps<T extends ElementType = "button"> = {
  as?: T;
  variant?: ButtonVariant;
  className?: string;
} & ComponentPropsWithoutRef<T>;

function Button<T extends ElementType = "button">({
  as,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps<T>) {
  const Component = as || "button";
  const variantClass = variant === "secondary" ? "button-secondary" : "button-primary";

  return <Component className={`button ${variantClass} ${className}`.trim()} {...props} />;
}

export default Button;
