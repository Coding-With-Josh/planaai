import { forwardRef } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { useThemeTokens } from '@/lib/theme/ThemeProvider';

export type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = {
  title: string;
  variant?: ButtonVariant;
} & TouchableOpacityProps;

export const Button = forwardRef<View, ButtonProps>(
  ({ title, variant = 'primary', style, ...touchableProps }, ref) => {
    const tokens = useThemeTokens();

    const bg =
      variant === 'primary'
        ? tokens.buttonPrimaryBg
        : tokens.buttonSecondaryBg;
    const fg =
      variant === 'primary'
        ? tokens.buttonPrimaryFg
        : tokens.buttonSecondaryFg;

    return (
      <TouchableOpacity
        ref={ref as React.RefObject<any>}
        {...touchableProps}
        style={[styles.base, { backgroundColor: bg }, StyleSheet.flatten(style)]}
        activeOpacity={0.9}
      >
        <Text style={[styles.text, { color: fg }]}>{title}</Text>
      </TouchableOpacity>
    );
  },
);

Button.displayName = 'Button';

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
