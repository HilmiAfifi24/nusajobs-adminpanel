# NusaJobs Admin Panel

Modern and elegant admin panel for NusaJobs recruitment platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🎨 Design Features

- **Modern Glassmorphism UI**: Beautiful glass-effect components with backdrop blur
- **Gradient Themes**: 
  - Admin branding: Indigo → Purple
  - Login: Indigo → Purple
  - Forgot Password: Orange → Red
  - Reset Password: Green → Emerald
- **Animated Backgrounds**: Floating blob animations with grid pattern overlays
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Clean Architecture**: Separation of concerns with domain, application, and infrastructure layers

## 🚀 Features

### Authentication System
- ✅ Modern login page with email/password authentication
- ✅ Forgot password flow with email validation
- ✅ Password reset with strength meter
- ✅ Email verification support
- ✅ JWT-based authentication

### Dashboard
- ✅ Role-based access (Admin & Recruiter)
- ✅ Statistics cards with gradients and animations
- ✅ Quick actions for common tasks
- ✅ Activity timeline with real-time updates
- ✅ System status monitoring

### Admin Features
- 📊 Manage companies and recruiters
- 💼 View and moderate all job postings
- 📈 System analytics and reports
- 👥 User management

### Recruiter Features
- 📝 Post new job openings
- 📧 Review candidate applications
- 👤 Manage applicants
- 📊 Hiring analytics

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom gradients
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **State Management**: React Context API
- **Architecture**: Clean Architecture with DI Container

## 📁 Project Structure

```
src/
├── app/                      # Next.js app router
│   ├── dashboard/           # Dashboard pages
│   ├── login/              # Login page
│   ├── forgot-password/    # Forgot password page
│   ├── reset-password/     # Reset password page
│   └── globals.css         # Global styles with animations
├── components/
│   ├── auth/               # Authentication components
│   │   ├── AuthLayout.tsx        # Split-screen auth layout
│   │   ├── LoginForm.tsx         # Login form
│   │   ├── ForgotPasswordForm.tsx # Forgot password form
│   │   └── ResetPasswordForm.tsx  # Reset password form
│   ├── dashboard/          # Dashboard components
│   │   ├── DashboardHeader.tsx   # Header with user menu
│   │   ├── StatCard.tsx          # Statistics card
│   │   ├── QuickActions.tsx      # Quick action buttons
│   │   └── ActivityTimeline.tsx  # Activity feed
│   └── ui/                 # Base UI components
├── core/                   # Domain layer
│   ├── application/        # Use cases
│   └── domain/            # Entities & interfaces
├── infrastructure/         # Infrastructure layer
│   ├── di/               # Dependency injection
│   ├── http/             # HTTP client
│   └── repositories/     # Data repositories
└── presentation/          # Presentation layer
    └── context/          # React contexts
```

## 🎯 Design System

### Color Palette
- **Primary**: Indigo (600) → Purple (600)
- **Success**: Green (500) → Emerald (500)
- **Warning**: Orange (500) → Red (500)
- **Neutral**: Slate & Gray tones

### Typography
- **Headings**: Bold, gradient text
- **Body**: Regular, gray-600
- **Labels**: Medium, gray-700

### Animations
- `blob`: Floating background blobs (7s infinite)
- `fade-in`: Fade in elements
- `fade-in-up`: Slide up with fade
- `scale-up`: Scale with fade

## 🔑 Key Components

### AuthLayout
Split-screen authentication layout with:
- Left: Animated branding with features list
- Right: Form content
- Responsive mobile view

### DashboardHeader
Sticky header featuring:
- Logo with gradient glow effect
- Role badge
- Notification bell with badge
- Settings button
- User dropdown menu

### StatCard
Statistics display with:
- Icon with gradient background
- Value with trend indicator
- Progress bar animation
- Hover effects (scale, shadow, glow)

### ActivityTimeline
Real-time activity feed showing:
- Success (green), pending (blue), warning (orange) states
- Icon indicators
- Timestamp
- Description

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env.local` file with:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:3000`

## 📝 Authentication Flow

1. **Login** → Enter email/password → JWT token stored in AuthContext
2. **Forgot Password** → Enter email → Receive reset link via email
3. **Reset Password** → Click link → Enter new password → Redirected to login
4. **Dashboard** → Protected route → Auto redirect to login if not authenticated

## 🎨 Customization

### Changing Colors
Edit gradient themes in components:
```tsx
// Example: Change login button gradient
className="bg-linear-to-r from-blue-600 to-cyan-600"
```

### Adding Animations
Add keyframes in `globals.css`:
```css
@keyframes custom-animation {
  from { /* start state */ }
  to { /* end state */ }
}
```

### Custom Components
Follow the pattern:
1. Create in appropriate folder
2. Use TypeScript interfaces
3. Apply gradient + animation classes
4. Add hover effects

## 🔐 Security Features

- JWT token authentication
- Secure password requirements (8+ chars, uppercase, lowercase, number, special char)
- Password strength meter
- Email verification
- HTTPS only in production
- CSRF protection
- XSS prevention

## 📱 Responsive Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🎓 Best Practices

1. **Component Structure**: One component per file
2. **Type Safety**: Use TypeScript interfaces
3. **Naming**: PascalCase for components, camelCase for functions
4. **Styling**: Tailwind utility classes (bg-linear-to-*)
5. **State**: Lift state up, use context for global state
6. **Forms**: React Hook Form for validation

## 🐛 Troubleshooting

### Gradients not working?
- Check if you're using `bg-linear-to-*` (not `bg-gradient-to-*`)
- This is a custom Tailwind configuration

### Authentication failing?
- Verify backend API is running
- Check NEXT_PUBLIC_API_URL in .env.local
- Confirm JWT token is being stored

### Components not rendering?
- Clear `.next` folder and rebuild
- Check for TypeScript errors
- Verify imports are correct

## 📄 License

This project is part of the NusaJobs platform.

---

**Built with ❤️ for international hackathon competition**
