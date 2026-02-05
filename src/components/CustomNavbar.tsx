import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Theme } from '../theme';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const { width } = Dimensions.get('window');

export const CustomNavbar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 16) }]}>
      <View style={styles.content}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (route.name === 'CentralAction') {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={() => navigation.navigate('SmartForm')}
                style={styles.centralButtonContainer}
                activeOpacity={0.8}
              >
                <View style={styles.centralButton}>
                  <Icon name="plus" size={32} color={Theme.colors.backgroundDark} />
                </View>
              </TouchableOpacity>
            );
          }

          let iconName = 'home';
          let label = 'Pulse';

          switch (route.name) {
            case 'Pulse':
              iconName = isFocused ? 'home' : 'home-outline';
              label = 'Pulse';
              break;
            case 'Map':
              iconName = isFocused ? 'compass' : 'compass-outline';
              label = 'Map';
              break;
            case 'Reports':
              iconName = isFocused ? 'file-document' : 'file-document-outline';
              label = 'Reports';
              break;
            case 'Config':
              iconName = isFocused ? 'cog' : 'cog-outline';
              label = 'Config';
              break;
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.7}
            >
              <Icon
                name={iconName}
                size={28}
                color={isFocused ? Theme.colors.primary : Theme.colors.textSecondary}
              />
              <Text
                style={[
                  styles.label,
                  { color: isFocused ? Theme.colors.primary : Theme.colors.textSecondary },
                  isFocused && styles.labelFocused,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.glass,
    borderRadius: Theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    backdropFilter: 'blur(12px)', // Note: backdropFilter doesn't work in RN default styles, but we'll use translucent background
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
  },
  labelFocused: {
    fontWeight: '700',
  },
  centralButtonContainer: {
    marginTop: -40,
  },
  centralButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: Theme.colors.backgroundDark,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
});
