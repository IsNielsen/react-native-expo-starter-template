import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, Alert, Switch } from 'react-native';
import { supabase } from '../lib/supabase';
import { User } from '../types';
import { colors, typography, spacing, borderRadius, shadows, commonStyles } from '../styles';

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedBio, setEditedBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Settings states - customize these for your app
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [dataUsage, setDataUsage] = useState('0 MB');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        // Try to fetch from users table first
        const { data, error: dbError } = await supabase
          .from('users')
          .select('*')
          .eq('id', authUser.id)
          .single();
        
        if (data && !dbError) {
          setUser(data);
          setEditedName(data.name);
          setEditedBio(data.bio || '');
        } else {
          // If database fetch fails, create a default user object from auth data
          console.log('Database fetch failed, using auth data:', dbError);
          const defaultUser: User = {
            id: authUser.id,
            username: (authUser.email?.split('@')[0]) || 'user',
            name: (authUser.user_metadata?.full_name) || (authUser.email?.split('@')[0]) || 'User',
            email: authUser.email || 'user@example.com',
            image: 'https://via.placeholder.com/150',
            bio: '',
            created_at: new Date().toISOString(),
          };
          setUser(defaultUser);
          setEditedName(defaultUser.name);
          setEditedBio(defaultUser.bio || '');
        }
      } else {
        setError('No authenticated user found');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      setError('Failed to load profile');
      
      // Create a fallback user object
      const fallbackUser: User = {
        id: 'fallback-id',
        username: 'user',
        name: 'User',
        email: 'user@example.com',
        image: 'https://via.placeholder.com/150',
        bio: 'Profile loading failed',
        created_at: new Date().toISOString(),
      };
      setUser(fallbackUser);
      setEditedName(fallbackUser.name);
      setEditedBio(fallbackUser.bio || '');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Try to update in database first
      const { error } = await supabase
        .from('users')
        .update({
          name: editedName,
          bio: editedBio,
        })
        .eq('id', user.id);

      if (error) {
        console.log('Database update failed:', error);
        // If database update fails, just update local state
        Alert.alert('Note', 'Profile updated locally (database update failed)');
      } else {
        Alert.alert('Success', 'Profile updated successfully!');
      }
      
      // Update local state regardless
      setUser({ ...user, name: editedName, bio: editedBio });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSettingChange = (setting: string, value: boolean) => {
    Alert.alert(
      'Setting Changed',
      `${setting} ${value ? 'enabled' : 'disabled'}! Add your logic here.`
    );
  };

  const handleAction = (action: string) => {
    Alert.alert('Action', `${action} action triggered! Add your implementation here.`);
  };

  if (loading) {
    return (
      <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[commonStyles.bodyText, { fontSize: typography.lg, color: colors.textSecondary }]}>
          Loading profile...
        </Text>
      </View>
    );
  }

  if (error && !user) {
    return (
      <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center', padding: spacing.lg }]}>
        <Text style={[commonStyles.bodyText, { color: colors.error, textAlign: 'center', marginBottom: spacing.xl }]}>
          Error: {error}
        </Text>
        <TouchableOpacity style={[commonStyles.button, commonStyles.buttonPrimary]} onPress={fetchUserProfile}>
          <Text style={commonStyles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center', padding: spacing.lg }]}>
        <Text style={[commonStyles.bodyText, { color: colors.error, textAlign: 'center', marginBottom: spacing.xl }]}>
          No user data available
        </Text>
        <TouchableOpacity style={[commonStyles.button, commonStyles.buttonPrimary]} onPress={fetchUserProfile}>
          <Text style={commonStyles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Profile & Settings</Text>
        <TouchableOpacity 
          onPress={() => setIsEditing(!isEditing)}
          style={[commonStyles.button, { padding: spacing.sm, backgroundColor: colors.primary }]}
        >
          <Text style={commonStyles.buttonText}>
            {isEditing ? 'Cancel' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* User Profile Section */}
      <View style={[commonStyles.card, { alignItems: 'center', marginBottom: spacing.lg }]}>
        <Image 
          source={{ uri: user.image }} 
          style={{ width: 100, height: 100, borderRadius: 50, marginBottom: spacing.md }}
        />
        <Text style={[commonStyles.bodyText, { fontSize: typography.lg, color: colors.textSecondary, marginBottom: spacing.md }]}>
          @{user.username}
        </Text>
        
        {isEditing ? (
          <View style={{ width: '100%', alignItems: 'center' }}>
            <Text style={commonStyles.inputLabel}>Name</Text>
            <TextInput
              style={commonStyles.input}
              value={editedName}
              onChangeText={setEditedName}
              placeholder="Enter your name"
            />
            
            <Text style={commonStyles.inputLabel}>Bio</Text>
            <TextInput
              style={[commonStyles.input, { height: 80, textAlignVertical: 'top', paddingTop: spacing.md }]}
              value={editedBio}
              onChangeText={setEditedBio}
              placeholder="Tell us about yourself"
              multiline
              numberOfLines={3}
            />
            
            <TouchableOpacity 
              onPress={handleSaveProfile}
              style={[commonStyles.button, commonStyles.buttonSecondary, { marginTop: spacing.xl, width: '100%' }]}
              disabled={loading}
            >
              <Text style={commonStyles.buttonText}>
                {loading ? 'Saving...' : 'Save Changes'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <Text style={[commonStyles.title, { marginBottom: spacing.sm }]}>{user.name}</Text>
            {user.bio && <Text style={[commonStyles.bodyText, { textAlign: 'center', marginBottom: spacing.sm }]}>{user.bio}</Text>}
            <Text style={commonStyles.caption}>{user.email}</Text>
          </View>
        )}
      </View>

      {/* Account Stats */}
      <View style={[commonStyles.card, { flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing.lg }]}>
        <View style={{ alignItems: 'center' }}>
          <Text style={commonStyles.statNumber}>0</Text>
          <Text style={commonStyles.statLabel}>Projects</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={commonStyles.statNumber}>0</Text>
          <Text style={commonStyles.statLabel}>Tasks</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={commonStyles.statNumber}>0%</Text>
          <Text style={commonStyles.statLabel}>Completion</Text>
        </View>
      </View>

      {/* Settings Section */}
      <View style={commonStyles.card}>
        <Text style={commonStyles.headerTitle}>Preferences</Text>
        
        <View style={commonStyles.settingItem}>
          <View style={commonStyles.settingInfo}>
            <Text style={commonStyles.settingLabel}>Push Notifications</Text>
            <Text style={commonStyles.settingDescription}>Receive notifications for important updates</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={(value) => {
              setNotificationsEnabled(value);
              handleSettingChange('Notifications', value);
            }}
          />
        </View>

        <View style={commonStyles.settingItem}>
          <View style={commonStyles.settingInfo}>
            <Text style={commonStyles.settingLabel}>Dark Mode</Text>
            <Text style={commonStyles.settingDescription}>Use dark theme for the app</Text>
          </View>
          <Switch
            value={darkModeEnabled}
            onValueChange={(value) => {
              setDarkModeEnabled(value);
              handleSettingChange('Dark Mode', value);
            }}
          />
        </View>

        <View style={commonStyles.settingItem}>
          <View style={commonStyles.settingInfo}>
            <Text style={commonStyles.settingLabel}>Auto Sync</Text>
            <Text style={commonStyles.settingDescription}>Automatically sync data in background</Text>
          </View>
          <Switch
            value={autoSyncEnabled}
            onValueChange={(value) => {
              setAutoSyncEnabled(value);
              handleSettingChange('Auto Sync', value);
            }}
          />
        </View>
      </View>

      {/* Account Actions */}
      <View style={commonStyles.card}>
        <Text style={commonStyles.headerTitle}>Account Actions</Text>
        
        <TouchableOpacity 
          style={[commonStyles.button, { backgroundColor: colors.gray100, marginBottom: spacing.md }]}
          onPress={() => handleAction('Change Password')}
        >
          <Text style={[commonStyles.buttonText, { color: colors.text }]}>🔐 Change Password</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[commonStyles.button, { backgroundColor: colors.gray100, marginBottom: spacing.md }]}
          onPress={() => handleAction('Export Data')}
        >
          <Text style={[commonStyles.buttonText, { color: colors.text }]}>📊 Export My Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[commonStyles.button, { backgroundColor: colors.gray100, marginBottom: spacing.md }]}
          onPress={() => handleAction('Privacy Settings')}
        >
          <Text style={[commonStyles.buttonText, { color: colors.text }]}>🔒 Privacy Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[commonStyles.button, { backgroundColor: colors.gray100, marginBottom: spacing.md }]}
          onPress={() => handleAction('Help & Support')}
        >
          <Text style={[commonStyles.buttonText, { color: colors.text }]}>❓ Help & Support</Text>
        </TouchableOpacity>
      </View>

      {/* Data Usage */}
      <View style={commonStyles.card}>
        <Text style={commonStyles.headerTitle}>Data & Storage</Text>
        <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
          <Text style={[commonStyles.bodyText, { color: colors.textSecondary }]}>Storage Used:</Text>
          <Text style={[commonStyles.bodyText, { fontWeight: '500' }]}>{dataUsage}</Text>
        </View>
        <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
          <Text style={[commonStyles.bodyText, { color: colors.textSecondary }]}>Last Backup:</Text>
          <Text style={[commonStyles.bodyText, { fontWeight: '500' }]}>Never</Text>
        </View>
        <View style={[commonStyles.listItem, { borderBottomWidth: 0 }]}>
          <Text style={[commonStyles.bodyText, { color: colors.textSecondary }]}>Sync Status:</Text>
          <Text style={[commonStyles.bodyText, { fontWeight: '500' }]}>Not configured</Text>
        </View>
      </View>

      {/* Danger Zone */}
      <View style={commonStyles.card}>
        <Text style={commonStyles.headerTitle}>Danger Zone</Text>
        <TouchableOpacity 
          style={[commonStyles.button, { backgroundColor: colors.error }]}
          onPress={() => Alert.alert(
            'Delete Account',
            'This action cannot be undone. Are you sure?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => handleAction('Delete Account') }
            ]
          )}
        >
          <Text style={commonStyles.buttonText}>🗑️ Delete Account</Text>
        </TouchableOpacity>
      </View>

      {/* Customization Guide */}
      <View style={commonStyles.card}>
        <Text style={commonStyles.headerTitle}>Customization Guide</Text>
        <Text style={commonStyles.bodyText}>
          • Update account stats to show your app's metrics{'\n'}
          • Modify preferences to match your app's settings{'\n'}
          • Add/remove account actions based on your needs{'\n'}
          • Connect data usage to your actual storage system{'\n'}
          • Implement the action handlers with your business logic
        </Text>
      </View>
    </ScrollView>
  );
}
