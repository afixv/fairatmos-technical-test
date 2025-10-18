# Employee Management System

A modern, responsive single-page application for managing employee rosters built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Employee List View**: Display employees in a responsive table (desktop) or card layout (mobile)
- **Add New Employee**: Modal form with comprehensive client-side validation
- **Real-time Validation**: Instant feedback for form inputs
- **Tag-based Hobbies**: Add up to 5 hobbies with a tag input interface
- **Toast Notifications**: Success and error feedback for all operations
- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes
- **Loading States**: Skeleton loaders for better UX during data fetching
- **Error Handling**: Graceful error handling with retry functionality
- **Accessibility**: Keyboard navigation, ARIA attributes, and semantic HTML

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. Clone the repository (if applicable) or navigate to the project directory:

```bash
cd fairatmos-technical-test
```

2. Install dependencies:

```bash
npm install
```

## 🏃 Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📁 Project Structure

```
fairatmos-technical-test/
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Main page component
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── SkeletonLoader.tsx
│   │   │   ├── HobbyBadge.tsx
│   │   │   ├── Pagination.tsx
│   │   │   └── index.ts
│   │   └── feature/           # Feature-specific components
│   │       ├── EmployeeTable.tsx
│   │       ├── AddEmployeeForm.tsx
│   │       └── index.ts
│   ├── lib/
│   │   ├── api.ts             # API client and functions
│   │   └── useEmployeeForm.ts # Custom hook for employee form
│   └── types/
│       └── index.ts           # TypeScript type definitions
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts
```

## 🎨 Technology Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Image Optimization**: next/image
- **Linting**: ESLint

## 🔑 API Configuration

The application connects to the Fairatmos API:

- **Endpoint**: `https://api.fairatmos.dev/api/v1/trial-test/frontend`
- **Signature**: `fairatmos-afix-vega`

API configuration can be found in `src/lib/api.ts`.

## ✅ Form Validation Rules

The Add Employee form includes the following validation:

- **Full Name**: Required
- **Gender**: Required (Male/Female)
- **Age**: Required, must be between 20-40 (inclusive)
- **Hobby**: Required, 1-5 hobbies, tag-based input
- **Department**: Required, dropdown selection

## 📱 Responsive Design

- **Desktop** (≥768px): Table layout with all columns visible
- **Mobile** (<768px): Card-based layout with stacked information
- **Tablet**: Optimized intermediate layout

## 🎯 Key Features Implementation

### Client-Side Validation

- Real-time validation on input blur
- Error messages displayed below invalid fields
- Submit button disabled until form is valid
- Prevent adding more than 5 hobbies

### Toast Notifications

- Success message on successful employee addition
- Error messages for API failures
- Auto-dismiss after 4 seconds
- Positioned at top-right corner

### Loading States

- Skeleton loader mimics table structure
- Loading indicator in submit button
- Disabled state during API calls

### Error Handling

- Graceful API error handling
- User-friendly error messages
- Retry button for failed requests
- Network error recovery

## 🧪 Testing the Application

1. Start the development server: `npm run dev`
2. Open [http://localhost:3000](http://localhost:3000)
3. Test the following:
   - View employee list
   - Click "Add New Employee"
   - Test form validation
   - Add a new employee
   - Observe toast notifications
   - Test responsive layout (resize browser)

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use, the application will automatically try the next available port.

### API Connection Issues

- Verify your internet connection
- Check if the API endpoint is accessible
- Review the API signature in `src/lib/api.ts`

### Build Errors

- Clear the `.next` directory: `rm -rf .next` (or `Remove-Item -Recurse -Force .next` on Windows)
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

## 📝 Code Quality

The project follows best practices:

- TypeScript strict mode
- ESLint configuration
- Component-based architecture
- Single responsibility principle
- Separation of concerns
- Semantic HTML
- Accessibility (A11y) guidelines

## 📄 License

This project is created for the Fairatmos Frontend Technical Test.

## 👤 Author

**Afix Vega**

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
