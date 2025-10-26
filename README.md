
   # TicketApp - Vue.js Ticket Management System
   
   A comprehensive, single-page ticket management web application built with Vue.js 3, featuring authentication, CRUD operations, and a beautiful responsive design.
   
   ## 🌟 Features
   
   ### Core Functionality
   - **Landing Page**: Attractive hero section with wavy SVG background and animated decorative circles
   - **Authentication System**: Complete login and signup with real-time form validation
   - **Protected Dashboard**: View ticket statistics (Total, Open, In Progress, Closed)
   - **Ticket Management**: Full CRUD operations with status tracking
   - **Toast Notifications**: Real-time feedback for all user actions
   - **Route Guards**: Secure access control for protected routes
   
   ### Design Elements
   - **Wavy Hero Background**: SVG-based wave pattern with gradient
   - **Decorative Circles**: Floating animated circles for visual appeal
   - **Card-Based Layout**: Modern box design with shadows and rounded corners
   - **Status Colors**: Visual indicators (Green for Open, Amber for In Progress, Gray for Closed)
   - **Responsive Design**: Mobile-first approach with collapsible navigation
   - **Max-Width Constraint**: 1440px centered content for optimal viewing
   
   ## 🛠️ Technologies Used
   
   ### Frontend Framework
   - **Vue.js 3** - Progressive JavaScript framework (Composition API)
   - **Vite** - Next-generation frontend build tool
   - **Vue Router 4** - Official router for Vue.js
   - **Pinia** - Intuitive state management for Vue
   
   ### Data Storage
   - **localStorage** - Client-side data persistence for tickets and authentication
   
   ## 📋 Project Structure
   
   ```
   src/
   ├── components/
   │   └── common/
   │       ├── AppHeader.vue    # Navigation header with mobile support
   │       ├── AppFooter.vue    # Consistent footer across pages
   │       └── Toast.vue        # Notification component
   ├── views/
   │   ├── Landing.vue          # Landing page with hero and features
   │   ├── Login.vue            # Login page with validation
   │   ├── Signup.vue           # Signup page with validation
   │   ├── Dashboard.vue        # Protected dashboard with stats
   │   └── Tickets.vue          # Ticket management CRUD
   ├── stores/
   │   ├── auth.js              # Authentication state management
   │   └── tickets.js           # Ticket state management
   ├── router/
   │   └── index.js             # Route configuration with guards
   ├── App.vue                  # Root component
   ├── main.js                  # Application entry point
   └── style.css                # Global styles
   ```
   
   ## 🚀 Setup Instructions
   
   ### Prerequisites
   - Node.js 18 or higher
   - npm (comes with Node.js)
   
   ### Installation
   
   1. **Install Dependencies**
      ```bash
      npm install
      ```
   
   2. **Start Development Server**
      ```bash
      npm run dev
      ```
      The application will be available at `http://localhost:5000`
   
   3. **Build for Production**
      ```bash
      npm run build
      ```
   
   4. **Preview Production Build**
      ```bash
      npm run preview
      ```
   
   ## 🔐 Authentication
   
   ### Session Management
   - **Session Key**: `ticketapp_session` (localStorage)
   - **User Data Key**: `ticketapp_users` (localStorage)
   - **Ticket Data Key**: `ticketapp_tickets` (localStorage)
   
   ### Test Credentials
   Since this is a demo application, you can create your own account using the signup page. Example credentials:
   
   **Option 1: Create New Account**
   - Navigate to `/auth/signup`
   - Fill in your details (any email format works)
   - Minimum password length: 6 characters
   
   **Option 2: Create Test Account**
   1. Go to signup page
   2. Name: `Test User`
   3. Email: `test@example.com`
   4. Password: `test123`
   
   ## 📱 Usage Guide
   
   ### 1. Landing Page
   - View the application features and benefits
   - Click "Get Started" to create an account
   - Click "Login" if you already have an account
   
   ### 2. Authentication
   - **Sign Up**: Create a new account with name, email, and password
   - **Login**: Access your account with email and password
   - All forms include real-time validation with inline error messages
   
   ### 3. Dashboard
   - View ticket statistics at a glance
   - See total, open, in-progress, and closed ticket counts
   - Access ticket management from quick actions
   - Logout from the dashboard
   
   ### 4. Ticket Management
   - **Create**: Click "Create Ticket" button and fill in the form
     - Title: Required field
     - Description: Optional field
     - Status: Required (open, in_progress, or closed)
   - **Read**: View all tickets in card format with status badges
   - **Update**: Click edit icon (✏️) on any ticket card
   - **Delete**: Click delete icon (🗑️) and confirm deletion
   
   ### 5. Status Workflow
   - **Open** (Green): New tickets
   - **In Progress** (Amber): Tickets being worked on
   - **Closed** (Gray): Completed tickets
   
   ## ✅ Validation Rules
   
   ### Authentication Forms
   - **Email**: Must be valid email format
   - **Password**: Minimum 6 characters
   - **Name**: Minimum 2 characters (signup only)
   - **Confirm Password**: Must match password (signup only)
   
   ### Ticket Forms
   - **Title**: Required field, cannot be empty
   - **Status**: Required, must be one of: `open`, `in_progress`, `closed`
   - **Description**: Optional field
   
   ## 🎨 Design Features
   
   ### Responsive Breakpoints
   - Mobile: < 768px (stacked layout, collapsible menu)
   - Tablet: 768px - 1024px (grid layout)
   - Desktop: > 1024px (full grid layout, max-width 1440px)
   
   ### Color Scheme
   - Primary Blue: `#2563eb`
   - Success Green: `#10b981`
   - Warning Amber: `#f59e0b`
   - Error Red: `#ef4444`
   - Neutral Gray: `#6b7280`
   
   ### Accessibility Features
   - Semantic HTML elements
   - ARIA labels for interactive elements
   - Keyboard navigation support
   - Focus states on all interactive elements
   - Color contrast compliance
   
   ## 🔒 Security Features
   
   ### Route Protection
   - Protected routes: `/dashboard`, `/tickets`
   - Automatic redirect to login for unauthorized access
   - Session validation on each route change
   
   ### Data Validation
   - Client-side validation for all forms
   - Strict status value enforcement
   - XSS prevention through Vue's built-in escaping
   
   ## 🌐 State Management
   
   ### Auth Store
   - User authentication state
   - Session management
   - Login/Signup/Logout operations
   
   ### Ticket Store
   - Ticket CRUD operations
   - Real-time statistics computation
   - LocalStorage synchronization
   
   ## 🐛 Error Handling
   
   The application implements comprehensive error handling:
   
   1. **Form Validation Errors**: Inline error messages below fields
   2. **Authentication Errors**: Toast notifications for failed login/signup
   3. **CRUD Operation Errors**: Toast notifications for failed operations
   4. **Route Protection**: Automatic redirect for unauthorized access
   5. **Data Persistence**: Graceful handling of localStorage errors
   
   ## 📄 License
   
   This project is created for demonstration purposes.
   
   ## 👤 Author
   
   Built with Vue.js 3, Vite, Vue Router, and Pinia.
   
   ---
   
   **Enjoy managing your tickets! 🎫**
   (Implement a comprehensive ticket management system with user authentication)
   