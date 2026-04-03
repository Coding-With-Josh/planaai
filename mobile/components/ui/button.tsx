import { forwardRef, type ReactNode } from "react";
import { Text, TouchableOpacity, TouchableOpacityProps, View } from "react-native";
import { useThemeTokens } from "@/lib/theme/ThemeProvider";

export type ButtonVariant = "primary" | "secondary";

type ButtonProps = TouchableOpacityProps & {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
};

const variantButtonClasses: Record<ButtonVariant, string> = {
  primary: "bg-button-primary",
  secondary: "bg-button-secondary",
};

const variantTextClasses: Record<ButtonVariant, string> = {
  primary: "text-button-primary-fg",
  secondary: "text-button-secondary-fg",
};

export const Button = forwardRef<View, ButtonProps>(
  function Button(
    { variant = "primary", className, children, style, ...props },
    ref
  ) {
    const tokens = useThemeTokens();

    const bg =
      variant === "primary"
        ? tokens.buttonPrimaryBg
        : tokens.buttonSecondaryBg;
    const fg =
      variant === "primary"
        ? tokens.buttonPrimaryFg
        : tokens.buttonSecondaryFg;

    const buttonClassName = [
      "flex flex-row items-center justify-center rounded-full py-4 px-8 gap-2 active:opacity-90",
      variantButtonClasses[variant],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const textClassName = [
      "text-lg font-semibold tracking-tighter text-center",
      variantTextClasses[variant],
    ].join(" ");

    return (
      <TouchableOpacity
        ref={ref as React.RefObject<any>}
        activeOpacity={0.9}
        className={buttonClassName}
        style={[{ backgroundColor: bg }, style]}
        {...props}
      >
        {typeof children === "string" ? (
          <Text className={textClassName} style={{ color: fg }}>
            {children}
          </Text>
        ) : (
          children
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = "Button";
