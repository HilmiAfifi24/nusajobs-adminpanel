# NusaJobs Admin Panel - Authentication

Admin & Recruiter authentication system with Clean Architecture.

## 🏗️ Architecture

```
src/
├── core/
│   ├── domain/              # Business entities & contracts
│   │   ├── entities/
│   │   │   └── User.ts
│   │   └── repositories/
│   │       └── IAuthRepository.ts
│   └── application/         # Use cases (business logic)
│       └── use-cases/auth/
│           ├── LoginUseCase.ts
│           └── LogoutUseCase.ts
├── infrastructure/          # External implementations
│   ├── http/
│   │   └── axiosClient.ts
│   ├── repositories/
│   │   └── AuthRepository.ts
│   └── di/
│       └── container.ts
└── presentation/            # UI & React components
    └── context/
        └── AuthContext.tsx
```

## 🚀 Features

- **Role-based Authentication**: Supports Admin and Recruiter roles
- **Clean Architecture**: Separation of concerns with clear boundaries
- **Type-safe**: Full TypeScript implementation
- **Form Validation**: React Hook Form with validation
- **Protected Routes**: Automatic redirection based on auth state
- **Persistent Login**: LocalStorage for token management
- **Error Handling**: User-friendly error messages

## 📝 Usage

### Login
- **Admin**: admin@nusajobs.com / Admin@123456
- **Recruiter**: Use credentials created by admin

### Pages
- `/` - Auto-redirects based on auth state
- `/login` - Login page for admin/recruiter
- `/dashboard` - Protected dashboard (requires auth)

## 🔧 Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🎯 Role Validation

The AuthRepository automatically validates user roles:
- Only allows `admin` and `recruiter` roles
- Candidates are blocked from accessing admin panel
- Shows role-specific dashboard content

## 🔄 API Endpoints Used

- `POST /api/auth/login` - Login admin/recruiter
- `POST /api/auth/logout` - Logout user

## 💡 How It Works

1. **User enters credentials** → Login form
2. **Form validation** → React Hook Form validates input
3. **Use case execution** → LoginUseCase handles business logic
4. **Repository call** → AuthRepository makes HTTP request
5. **Role check** → Only admin/recruiter allowed
6. **Token storage** → Save to localStorage
7. **Context update** → AuthContext updates app state
8. **Redirect** → Navigate to dashboard

## 🛡️ Security Features

- JWT token in Authorization header
- HttpOnly cookies for refresh token
- Automatic token expiry handling (401 redirect)
- Role-based access control
- Password validation

## 🧪 Testing

Start the backend:
```bash
cd nusajobs-backend
npm run dev
```

Start the admin panel:
```bash
cd nusajobs-adminpanel
npm run dev
```

Access: http://localhost:3000
