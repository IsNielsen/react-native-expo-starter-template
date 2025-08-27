import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { supabase } from './src/lib/supabase';
import Login from './src/component/Login';
import Signup from './src/component/Signup';
import MainNavigation from './src/component/MainNavigation';
import Home from './src/component/Home';
import Tools from './src/component/Tools';
import Profile from './src/component/Profile';
import { AuthState } from './src/types';

export default function App() {
  const [session, setSession] = useState(null);
  const [authState, setAuthState] = useState<AuthState>('login');
  const [currentTab, setCurrentTab] = useState('home');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        setAuthState('authenticated');
      }
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        setAuthState('authenticated');
      } else {
        setAuthState('login');
      }
    });
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return <Home />;
      case 'explore':
        return <Tools />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  if (authState === 'authenticated') {
    return (
      <View style={{ flex: 1 }}>
        {renderContent()}
        <MainNavigation 
          currentTab={currentTab} 
          onTabPress={setCurrentTab} 
        />
      </View>
    );
  }

  if (authState === 'signup') {
    return (
      <Signup onSwitchToLogin={() => setAuthState('login')} />
    );
  }

  return (
    <Login onSwitchToSignup={() => setAuthState('signup')} />
  );
}