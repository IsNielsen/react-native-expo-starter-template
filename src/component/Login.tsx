import React, { useState } from 'react';
import { View, Text, TextInput, Button, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { supabase } from '../lib/supabase';
import { colors, typography, spacing, borderRadius, commonStyles } from '../styles';
// import { signInWithOAuth } from '../lib/supabase'; // Uncomment when ready to implement Google OAuth

interface LoginProps {
  onSwitchToSignup: () => void;
}

export default function Login({ onSwitchToSignup }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) Alert.alert(error.message);
    setLoading(false);
  }

  // Google OAuth function - uncomment when ready to implement
  /*
  async function signInWithGoogle() {
    setLoading(true);
    const { error } = await signInWithOAuth('google');

    if (error) Alert.alert('OAuth Error', error.message);
    setLoading(false);
  }
  */

  return (
    <View style={commonStyles.container}>
      <View style={{ padding: spacing.lg, flex: 1, justifyContent: 'center' }}>
        {/* Header Section */}
        <View style={{ marginBottom: spacing['3xl'], alignItems: 'center' }}>
          <Text style={[commonStyles.title, { textAlign: 'center', marginBottom: spacing.md }]}>
            Welcome Back
          </Text>
          <Text style={[commonStyles.subtitle, { textAlign: 'center' }]}>
            Sign in to your account
          </Text>
        </View>
        
        {/* Form Section */}
        <View style={commonStyles.card}>
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={commonStyles.inputLabel}>Email</Text>
            <TextInput
              style={commonStyles.input}
              onChangeText={(text) => setEmail(text)}
              value={email}
              placeholder="email@address.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
          
          <View style={{ marginBottom: spacing.xl }}>
            <Text style={commonStyles.inputLabel}>Password</Text>
            <TextInput
              style={commonStyles.input}
              onChangeText={(text) => setPassword(text)}
              value={password}
              placeholder="Password"
              secureTextEntry
              autoCapitalize="none"
            />
          </View>
          
          <View style={{ marginBottom: spacing.lg }}>
            <Button title="Sign In" disabled={loading} onPress={signInWithEmail} />
          </View>
          
          {/* Google OAuth Button - uncomment when ready to implement */}
          {/*
          <View style={{ marginBottom: spacing.lg }}>
            <Button title="Sign in with Google" disabled={loading} onPress={signInWithGoogle} />
          </View>
          */}
        </View>
        
        {/* Switch to Signup */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl }}>
          <Text style={[commonStyles.bodyText, { color: colors.textSecondary }]}>
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={onSwitchToSignup}>
            <Text style={[commonStyles.bodyText, { color: colors.primary, fontWeight: '600' }]}>
              Sign up
            </Text>
          </TouchableOpacity>
        </View>
        
        {loading && <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: spacing.xl }} />}
      </View>
    </View>
  );
}
