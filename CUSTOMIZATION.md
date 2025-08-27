# Quick Customization Guide

This guide helps you quickly customize this starter template for your specific app needs.

## 🚀 Quick Start Customization

### 1. App Identity (5 minutes)
```bash
# Update app name and bundle identifier
# Edit app.json
"name": "Your App Name",
"slug": "your-app-slug"

# Edit package.json
"name": "your-app-name",
"description": "Your app description"
```

### 2. Supabase Configuration (10 minutes)
```typescript
// Edit src/lib/supabase.ts
const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'
```

### 3. User Data Model (5 minutes)
```typescript
// Edit src/types.ts
export type User = {
  id: string;
  username: string;
  name: string;
  email: string;
  image: string;
  bio?: string;
  // Add your custom fields here
  phone?: string;
  company?: string;
  role?: string;
};
```

### 4. Navigation Structure (10 minutes)
```typescript
// Edit src/component/MainNavigation.tsx
// Change tab names and add/remove tabs as needed
const tabs = ['home', 'dashboard', 'profile', 'settings'];
```

## 🎨 Visual Customization

### Color Scheme
```typescript
// Common color variables to update across components
const colors = {
  primary: '#007AFF',      // Main brand color
  secondary: '#34C759',    // Success/action color
  background: '#f5f5f5',   // Background color
  surface: '#ffffff',      // Card/surface color
  text: '#000000',         // Primary text
  textSecondary: '#666666' // Secondary text
};
```

### Typography
```typescript
// Common text styles to update
const textStyles = {
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666' },
  body: { fontSize: 16, lineHeight: 24 },
  caption: { fontSize: 14, color: '#999' }
};
```

## 📱 Page Customization

### Home Page (src/component/Home.tsx)
- Replace placeholder content with your app's main features
- Add your primary navigation or dashboard
- Customize the header and main content area

### Explore Page (src/component/Explore.tsx)
- Change to match your app's discovery features
- Modify categories and trending items
- Update suggested accounts to relevant content

### Profile Page (src/component/Profile.tsx)
- Customize profile fields based on your user model
- Add/remove editable fields
- Modify the stats section for your metrics

## 🔐 Authentication Customization

### Login/Signup Forms
```typescript
// Edit src/component/Login.tsx and Signup.tsx
// Add/remove form fields as needed
// Customize validation rules
// Modify OAuth providers (add GitHub, Facebook, etc.)
```

### Enabling Google OAuth
The Google OAuth functionality is currently commented out. To enable it:

1. **Uncomment the OAuth helper function** in `src/lib/supabase.ts`
2. **Uncomment the Google OAuth functions** in Login.tsx and Signup.tsx
3. **Uncomment the Google OAuth buttons** in both components
4. **Set up Google OAuth** in your Supabase project
5. **Configure Google Cloud Console** with your OAuth credentials

### User Profile Creation
```typescript
// Edit src/component/Signup.tsx
// Modify the profile creation logic
// Add additional user data collection
// Customize the database insertion
```

## 📊 Database Schema

### Default Users Table
```sql
-- This is created automatically, but you can modify it
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  image TEXT DEFAULT 'https://via.placeholder.com/150',
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Add Custom Tables
```sql
-- Example: Add a posts table for a social app
CREATE TABLE public.posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🚀 Adding New Features

### New Navigation Tab
1. Create new component in `src/component/`
2. Add to `MainNavigation.tsx`
3. Update types if needed

### New API Integration
1. Add API client in `src/lib/`
2. Create new types in `src/types.ts`
3. Integrate into relevant components

### State Management
1. Use React's built-in state for simple cases
2. Consider Context API for shared state
3. Add Redux/Zustand for complex state if needed

## 📝 Common Customizations

### Social Media App
- Replace Home with feed
- Add post creation
- Include like/comment functionality

### E-commerce App
- Replace Home with product catalog
- Add shopping cart
- Include order management

### Productivity App
- Replace Home with dashboard
- Add task management
- Include progress tracking

### Content App
- Replace Home with content feed
- Add content creation
- Include categories and search

## ⚡ Performance Tips

- Use `React.memo()` for expensive components
- Implement proper loading states
- Add error boundaries
- Optimize images and assets
- Use lazy loading for heavy components

## 🔧 Development Workflow

1. **Fork/Clone** this template
2. **Customize** app identity and configuration
3. **Modify** components for your use case
4. **Add** your business logic
5. **Test** thoroughly
6. **Deploy** and iterate

## 📚 Next Steps

After customization:
- Add your specific business logic
- Integrate additional APIs
- Implement advanced features
- Add testing
- Set up CI/CD
- Prepare for app store submission

This template gives you a solid foundation - now make it your own! 🎉
