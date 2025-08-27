import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { supabase } from '../lib/supabase';
import { colors, typography, spacing, borderRadius, shadows, commonStyles } from '../styles';

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut();
          }
        }
      ]
    );
  };

  const handleAction = (action: string) => {
    Alert.alert('Action', `${action} action triggered! Add your logic here.`);
  };

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Dashboard</Text>
        <TouchableOpacity 
          style={[commonStyles.button, { backgroundColor: colors.error, paddingHorizontal: spacing.md }]} 
          onPress={handleSignOut}
        >
          <Text style={commonStyles.buttonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
      
      <View style={{ padding: spacing.lg }}>
        {/* Welcome Section */}
        <View style={[commonStyles.card, { marginBottom: spacing.xl, alignItems: 'center', textAlign: 'center' }]}>
          <Text style={[commonStyles.title, { textAlign: 'center', marginBottom: spacing.md }]}>
            Welcome to Your App!
          </Text>
          <Text style={[commonStyles.subtitle, { textAlign: 'center' }]}>
            This is your main dashboard. Customize it with your app's key features and metrics.
          </Text>
        </View>
        
        {/* Quick Stats */}
        <View style={{ marginBottom: spacing.xl }}>
          <Text style={[commonStyles.headerTitle, { marginBottom: spacing.md, fontSize: typography.xl }]}>
            Quick Stats
          </Text>
          <View style={commonStyles.actionGrid}>
            <View style={commonStyles.statCard}>
              <Text style={commonStyles.statNumber}>0</Text>
              <Text style={commonStyles.statLabel}>Total Items</Text>
            </View>
            <View style={commonStyles.statCard}>
              <Text style={commonStyles.statNumber}>0</Text>
              <Text style={commonStyles.statLabel}>Active Today</Text>
            </View>
            <View style={commonStyles.statCard}>
              <Text style={commonStyles.statNumber}>0%</Text>
              <Text style={commonStyles.statLabel}>Progress</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={commonStyles.card}>
          <Text style={commonStyles.headerTitle}>Quick Actions</Text>
          <View style={commonStyles.actionGrid}>
            <TouchableOpacity 
              style={[commonStyles.actionButton, { backgroundColor: colors.primary }]}
              onPress={() => handleAction('Create New')}
            >
              <Text style={commonStyles.actionButtonText}>Create New</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[commonStyles.actionButton, { backgroundColor: colors.secondary }]}
              onPress={() => handleAction('Search')}
            >
              <Text style={commonStyles.actionButtonText}>Search</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[commonStyles.actionButton, { backgroundColor: colors.warning }]}
              onPress={() => handleAction('Settings')}
            >
              <Text style={commonStyles.actionButtonText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[commonStyles.actionButton, { backgroundColor: colors.info }]}
              onPress={() => handleAction('Help')}
            >
              <Text style={commonStyles.actionButtonText}>Help</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={commonStyles.card}>
          <Text style={commonStyles.headerTitle}>Recent Activity</Text>
          <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
            <Text style={commonStyles.bodyText}>No recent activity</Text>
            <Text style={commonStyles.caption}>Add your app's activity here</Text>
          </View>
        </View>

        {/* System Status */}
        <View style={commonStyles.card}>
          <Text style={commonStyles.headerTitle}>System Status</Text>
          <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success, marginRight: spacing.md }} />
              <Text style={commonStyles.bodyText}>System: Online</Text>
            </View>
          </View>
          <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success, marginRight: spacing.md }} />
              <Text style={commonStyles.bodyText}>Database: Connected</Text>
            </View>
          </View>
          <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success, marginRight: spacing.md }} />
              <Text style={commonStyles.bodyText}>API: Ready</Text>
            </View>
          </View>
        </View>

        {/* Getting Started Guide */}
        <View style={commonStyles.card}>
          <Text style={commonStyles.headerTitle}>Getting Started</Text>
          <Text style={commonStyles.bodyText}>
            • Customize this dashboard with your app's features{'\n'}
            • Replace placeholder content with your actual data{'\n'}
            • Add your business logic to the action handlers{'\n'}
            • Modify the stats to show relevant metrics{'\n'}
            • Update the quick actions for your use case
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
