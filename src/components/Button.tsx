import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Theme } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  icon?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  style,
  textStyle,
  size = 'md',
}) => {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.button,
        isPrimary && styles.primaryButton,
        isOutline && styles.outlineButton,
        isGhost && styles.ghostButton,
        size === 'sm' && styles.smButton,
        size === 'lg' && styles.lgButton,
        style,
      ]}
    >
      {icon && (
        <Icon
          name={icon}
          size={size === 'sm' ? 16 : 20}
          color={isPrimary ? Theme.colors.backgroundDark : Theme.colors.primary}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.text,
          isPrimary && styles.primaryText,
          (isOutline || isGhost) && styles.outlineText,
          size === 'sm' && styles.smText,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.borderRadius.full,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
  },
  primaryButton: {
    backgroundColor: Theme.colors.primary,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  ghostButton: {
    backgroundColor: Theme.colors.primary + '1A', // 10% opacity
  },
  smButton: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
  },
  lgButton: {
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.md,
  },
  text: {
    fontWeight: '700',
    fontSize: 14,
  },
  primaryText: {
    color: Theme.colors.backgroundDark,
  },
  outlineText: {
    color: Theme.colors.primary,
  },
  smText: {
    fontSize: 12,
  },
  icon: {
    marginRight: Theme.spacing.xs,
  },
});
