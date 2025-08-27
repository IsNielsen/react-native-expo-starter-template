# React Native Starter Template

A clean, production-ready React Native starter template with Supabase authentication, modern UI components, and a solid foundation for building any type of app.

## Features

- **Supabase Authentication** with email/password (Google OAuth commented out, easily enableable)
- **Separate Login/Signup screens** with form validation
- **User profile management** system
- **Three-page navigation structure** (easily customizable)
- **Modern UI/UX** with clean, responsive design
- **TypeScript** support with proper type definitions
- **Ready-to-use components** that can be easily modified

## Quick Start

### 1. Prerequisites

- Node.js (v16 or higher)
- Expo CLI
- Supabase account

### 2. Install Dependencies

```bash
npm install
```

### 2.5. Environment Setup

1. **Copy the environment template**:
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env`** with your Supabase credentials:
   ```bash
   EXPO_PUBLIC_SUPABASE_URL=your_actual_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_actual_supabase_anon_key
   ```

**⚠️ Important**: Never commit your `.env` file to version control!

### 3. Supabase Setup

#### Basic Authentication (Currently Active):
The app currently uses email/password authentication. Google OAuth is commented out but can be easily enabled.

#### To Enable Google OAuth Later:
1. Go to your Supabase project dashboard
2. Navigate to **Authentication** > **Providers**
3. Enable **Google** provider
4. Add your Google OAuth credentials:
   - **Client ID**: Your Google OAuth client ID
   - **Client Secret**: Your Google OAuth client secret
   - **Redirect URL**: `https://your-project.supabase.co/auth/v1/callback`
5. Uncomment the Google OAuth code in the components

#### Create the users table:

```sql
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  image TEXT DEFAULT 'https://via.placeholder.com/150',
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);
```

### 4. Google OAuth Setup (Optional - Currently Disabled)

When you're ready to add Google OAuth:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Google+ API**
4. Go to **Credentials** > **Create Credentials** > **OAuth 2.0 Client IDs**
5. Set application type to **Web application**
6. Add authorized redirect URIs:
   - `https://your-project.supabase.co/auth/v1/callback`
   - `exp://localhost:8081` (for development)
7. Copy the Client ID and Client Secret to Supabase
8. Uncomment the Google OAuth code in the components

### 5. Customize for Your App

#### Update App Configuration:
- Modify `app.json` with your app name and bundle identifier
- Update `package.json` with your project details
- Change the Supabase URL and keys in `src/lib/supabase.ts`

#### Customize Components:
- **Login/Signup**: Modify forms to collect the data you need
- **Navigation Pages**: Replace the three sample pages with your app's content
- **User Types**: Update `src/types.ts` to match your data model
- **Styling**: Modify colors, fonts, and layouts in the StyleSheet objects

#### Add Your Features:
- Replace placeholder content in Home, Explore, and Profile
- Add new navigation tabs as needed
- Integrate additional APIs or services
- Add your business logic and state management

### 6. Run the App

```bash
npm start
```

## Template Structure

```
src/
├── component/
│   ├── Login.tsx          # Authentication login screen
│   ├── Signup.tsx         # User registration screen
│   ├── Home.tsx           # Main page (customize this)
│   ├── Explore.tsx        # Secondary page (customize this)
│   ├── Profile.tsx        # User profile page (customize this)
│   └── MainNavigation.tsx # Bottom tab navigation
├── lib/
│   └── supabase.ts        # Supabase client configuration
└── types.ts               # TypeScript type definitions
```

## What You Get

- **Authentication System**: Complete login/signup with email/password (Google OAuth easily enableable)
- **User Management**: User profiles with editable fields
- **Navigation**: Bottom tab navigation between pages
- **Form Handling**: Input validation and error handling
- **State Management**: Proper authentication state handling
- **UI Components**: Clean, modern design system
- **Type Safety**: Full TypeScript support

## Customization Examples

### Change App Theme:
```typescript
// In any component's StyleSheet
const styles = StyleSheet.create({
  primaryColor: '#007AFF', // Change to your brand color
  backgroundColor: '#f5f5f5', // Change background theme
  // ... other styles
});
```

### Add New Navigation Tab:
```typescript
// In MainNavigation.tsx
const tabs = ['home', 'explore', 'profile', 'settings']; // Add new tab
// Then add corresponding component and navigation logic
```

### Modify User Data Model:
```typescript
// In types.ts
export type User = {
  id: string;
  username: string;
  name: string;
  email: string;
  image: string;
  bio?: string;
  // Add your custom fields here
  phone?: string;
  address?: string;
  preferences?: any;
};
```

## Why This Template?

- **Fast Development**: Skip the boilerplate, start building features immediately
- **Production Ready**: Includes authentication, navigation, and proper error handling
- **Easy to Customize**: Clean, well-structured code that's easy to modify
- **Scalable**: Built with best practices for growing applications
- **Modern Stack**: Uses the latest React Native and Supabase features

## Next Steps

1. **Customize the branding** and visual identity
2. **Modify the navigation structure** for your app's needs
3. **Replace placeholder content** with your actual features
4. **Add your business logic** and API integrations
5. **Deploy and iterate** on your app

## 🔓 Enabling Google OAuth

When you're ready to add Google OAuth authentication:

1. **Uncomment the import** in `src/lib/supabase.ts`:
   ```typescript
   export const signInWithOAuth = async (provider: 'google' | 'github' | 'facebook') => { ... }
   ```

2. **Uncomment the function** in `src/component/Login.tsx`:
   ```typescript
   async function signInWithGoogle() { ... }
   ```

3. **Uncomment the button** in `src/component/Login.tsx`:
   ```typescript
   <Button title="Sign in with Google" disabled={loading} onPress={signInWithGoogle} />
   ```

4. **Repeat steps 2-3** for `src/component/Signup.tsx`

5. **Follow the Google OAuth setup** in the Supabase configuration section above

This template gives you a solid foundation to build any type of app - from social networks to productivity tools, e-commerce platforms to content apps. Just customize the components, add your features, and you're ready to go!

## 📖 Additional Resources

- **[CUSTOMIZATION.md](./CUSTOMIZATION.md)** - Quick customization guide with examples
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Detailed project structure and customization strategy
- **[Supabase Documentation](https://supabase.com/docs)** - Learn more about Supabase features
- **[React Native Documentation](https://reactnative.dev/)** - React Native best practices
- **[Expo Documentation](https://docs.expo.dev/)** - Expo development guide
