import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Theme } from '../theme';

interface CustomHeaderProps {
  title: string;
  subtitle?: string;
  showAvatar?: boolean;
  onNotificationPress?: () => void;
  onAvatarPress?: () => void;
  leftIcon?: string;
  onLeftPress?: () => void;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  title,
  subtitle,
  showAvatar = true,
  onNotificationPress,
  onAvatarPress,
  leftIcon,
  onLeftPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 16) }]}>
      <View style={styles.content}>
        <View style={styles.leftSection}>
          {leftIcon ? (
            <TouchableOpacity onPress={onLeftPress} style={styles.iconButton}>
              <Icon name={leftIcon} size={24} color={Theme.colors.white} />
            </TouchableOpacity>
          ) : showAvatar ? (
            <View style={styles.avatarRow}>
              <Icon name="account-circle" size={32} color={Theme.colors.primary} />
              <View style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
              </View>
            </View>
          ) : (
            <View style={styles.textContainer}>
              <Text style={styles.title}>{title}</Text>
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
          )}
        </View>

        <View style={styles.rightSection}>
          <TouchableOpacity onPress={onNotificationPress} style={styles.glassButton}>
            <View style={styles.badge} />
            <Icon name="bell-outline" size={20} color={Theme.colors.white} />
          </TouchableOpacity>
          {showAvatar && !leftIcon && (
             <TouchableOpacity onPress={onAvatarPress} style={styles.avatarSmall} />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Theme.spacing.md,
    paddingBottom: Theme.spacing.md,
    backgroundColor: Theme.colors.backgroundDark + 'CC', // 80% opacity
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 1,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  textContainer: {
    marginLeft: Theme.spacing.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.white,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginTop: -2,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  glassButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.glass,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Theme.colors.primary,
    borderWidth: 2,
    borderColor: Theme.colors.backgroundDark,
    zIndex: 1,
  },
  iconButton: {
    padding: Theme.spacing.xs,
  },
  avatarSmall: {
     width: 32,
     height: 32,
     borderRadius: 16,
     backgroundColor: Theme.colors.glass,
     borderWidth: 1,
     borderColor: Theme.colors.primary + '33',
  }
});
