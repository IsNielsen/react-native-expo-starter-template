import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, commonStyles } from '../styles';

interface MainNavigationProps {
  currentTab: string;
  onTabPress: (tab: string) => void;
}

export default function MainNavigation({ currentTab, onTabPress }: MainNavigationProps) {
  const tabs = [
    { id: 'home', label: 'Dashboard', icon: '🏠' },
    { id: 'explore', label: 'Tools', icon: '🛠️' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <View style={{
      flexDirection: 'row',
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.gray200,
      paddingBottom: spacing.md,
      paddingTop: spacing.sm,
      ...shadows.lg,
    }}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          style={{
            flex: 1,
            alignItems: 'center',
            paddingVertical: spacing.sm,
          }}
          onPress={() => onTabPress(tab.id)}
        >
          <Text style={{
            fontSize: typography.xl,
            marginBottom: spacing.xs,
          }}>
            {tab.icon}
          </Text>
          <Text style={{
            fontSize: typography.sm,
            fontWeight: currentTab === tab.id ? '600' : '400',
            color: currentTab === tab.id ? colors.primary : colors.textSecondary,
          }}>
            {tab.label}
          </Text>
          {currentTab === tab.id && (
            <View style={{
              position: 'absolute',
              bottom: 0,
              width: 20,
              height: 3,
              backgroundColor: colors.primary,
              borderRadius: borderRadius.full,
            }} />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}
