import React, { useState } from 'react';
import { Alert, View, Text, TextInput, Button, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { supabase } from '../lib/supabase';
import { colors, typography, spacing, borderRadius, commonStyles } from '../styles';
// import { signInWithOAuth } from '../lib/supabase'; // Uncomment when ready to implement Google OAuth
import { User } from '../types';

interface SignupProps {
  onSwitchToLogin: () => void;
}

export default function Signup({ onSwitchToLogin }: SignupProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);

  async function signUpWithEmail() {
    if (!email || !password || !username || !name) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    // First create the auth user
    const { data: { user }, error: authError } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (authError) {
      Alert.alert('Error', authError.message);
      setLoading(false);
      return;
    }

    if (user) {
      // Then create the user profile
      const { error: profileError } = await supabase
        .from('users')
        .insert([
          {
            id: user.id,
            username: username,
            name: name,
            email: email,
            bio: bio || '',
            image: 'https://via.placeholder.com/150',
            created_at: new Date().toISOString(),
          }
        ]);

      if (profileError) {
        Alert.alert('Error', 'Account created but profile setup failed. Please contact support.');
      } else {
        Alert.alert('Success', 'Account created successfully! Please check your email for verification.');
      }
    }
    
    setLoading(false);
  }

  // Google OAuth function - uncomment when ready to implement
  /*
  async function signUpWithGoogle() {
    setLoading(true);
    const { error } = await signInWithOAuth('google');

    if (error) Alert.alert('OAuth Error', error.message);
    setLoading(false);
  }
  */

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={{ padding: spacing.lg, flex: 1 }}>
        {/* Header Section */}
        <View style={{ marginBottom: spacing['3xl'], alignItems: 'center' }}>
          <Text style={[commonStyles.title, { textAlign: 'center', marginBottom: spacing.md }]}>
            Create Account
          </Text>
          <Text style={[commonStyles.subtitle, { textAlign: 'center' }]}>
            Join our community
          </Text>
        </View>
        
        {/* Form Section */}
        <View style={commonStyles.card}>
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={commonStyles.inputLabel}>Username *</Text>
            <TextInput
              style={commonStyles.input}
              onChangeText={(text) => setUsername(text)}
              value={username}
              placeholder="Choose a username"
              autoCapitalize="none"
            />
          </View>

          <View style={{ marginBottom: spacing.lg }}>
            <Text style={commonStyles.inputLabel}>Full Name *</Text>
            <TextInput
              style={commonStyles.input}
              onChangeText={(text) => setName(text)}
              value={name}
              placeholder="Enter your full name"
              autoCapitalize="words"
            />
          </View>
          
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={commonStyles.inputLabel}>Email *</Text>
            <TextInput
              style={commonStyles.input}
              onChangeText={(text) => setEmail(text)}
              value={email}
              placeholder="email@address.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
          
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={commonStyles.inputLabel}>Password *</Text>
            <TextInput
              style={commonStyles.input}
              onChangeText={(text) => setPassword(text)}
              value={password}
              placeholder="Create a password"
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <View style={{ marginBottom: spacing.xl }}>
            <Text style={commonStyles.inputLabel}>Bio</Text>
            <TextInput
              style={[commonStyles.input, { height: 80, textAlignVertical: 'top', paddingTop: spacing.md }]}
              onChangeText={(text) => setBio(text)}
              value={bio}
              placeholder="Tell us about yourself (optional)"
              multiline
              numberOfLines={3}
            />
          </View>
          
          <View style={{ marginBottom: spacing.lg }}>
            <Button title="Create Account" disabled={loading} onPress={signUpWithEmail} />
          </View>
          
          {/* Google OAuth Button - uncomment when ready to implement */}
          {/*
          <View style={{ marginBottom: spacing.lg }}>
            <Button title="Sign up with Google" disabled={loading} onPress={signUpWithGoogle} />
          </View>
          */}
        </View>
        
        {/* Switch to Login */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl, marginBottom: spacing['4xl'] }}>
          <Text style={[commonStyles.bodyText, { color: colors.textSecondary }]}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={onSwitchToLogin}>
            <Text style={[commonStyles.bodyText, { color: colors.primary, fontWeight: '600' }]}>
              Sign in
            </Text>
          </TouchableOpacity>
        </View>
        
        {loading && <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: spacing.xl }} />}
      </View>
    </ScrollView>
  );
}
