# Simple Student Admin Login App

This is a beginner React app. It lets a student or admin sign in and see pages for that role.

---

## What each file does

### `index.html`

- The browser page that loads the React app.
- Contains `<div id="root"></div>` where the app appears.

### `main.jsx`

- Starts React and renders the app.
- Wraps the whole app with:
  - `BrowserRouter` for normal URL routing.
  - `AuthProvider` for login state.
- This is where browser routing and app-level authentication begin.

### `App.jsx`

- Loads the route definitions from `routes/AppRoutes.jsx`.
- Uses `Suspense` so pages load lazily with a fallback message.

### `routes/AppRoutes.jsx`

- Defines all app routes.
- Uses `BrowserRouter` indirectly from `main.jsx`.
- Uses `Routes` and `Route` for page links.
- Implements:
  - `Login` route at `/`
  - `student` nested routes under `/student`
  - `admin` nested routes 4under `/admin`
- Uses `React.lazy` so page components load only when needed.
- Uses `ProtectedRoute` to block pages unless the user is logged in.
- Includes a dynamic route: `/student/profile/:id`

### `context/AuthContext.jsx`

- Creates `AuthContext` with `createContext()`.
- Provides login state through `AuthProvider`.
- Uses `useState()` to store the current user.
- Uses `useEffect()` to save the current user to `localStorage`.
- Exports `useAuth()` so other files can read login state.
- Contains login and logout functions.

### `components/LoginForm.jsx`

- Shows username and password inputs.
- Uses `useState()` to manage form fields and errors.
- Uses `useNavigate()` for programmatic routing after login.
- Calls `login()` from `AuthContext`.
- Redirects the user to `/student` or `/admin` on success.

### `components/ProtectedRoute.jsx`

- Checks login status and user role.
- Uses `useAuth()` to read `isLoggedIn` and `role`.
- Sends unauthorized users back to `/`.
- Protects student and admin sections.

### `components/Layout.jsx`

- Shows the page header, sidebar, and footer around protected pages.
- Uses `<Outlet />` for nested routing content.
- Works with nested student and admin routes.

### `components/Navbar.jsx`

- Shows the app title and current user info.
- Uses `useNavigate()` to send the user back to `/` on logout.
- Uses `useAuth()` to access the current user.

### `components/Sidebar.jsx`

- Shows menu links based on the current role.
- Uses `NavLink` for page navigation.
- Student users see student links.
- Admin users see admin links.

### `components/Footer.jsx`

- Shows a simple footer with the current year.

### `data/users.js`

- Contains sample users used for login.
- Each user has:
  - `id`
  - `name`
  - `username`
  - `password`
  - `role`

### `pages/login.jsx`

- The login page shown at `/`.
- Displays the `LoginForm` component.

### `pages/student/StudentDashboard.jsx`

- Shows a student dashboard.
- Uses `useAuth()` to show the current student name.
- Uses a link to the dynamic profile route `/student/profile/:id`.

### `pages/student/StudentProfile.jsx`

- Shows profile details for the current student.
- Uses `useParams()` to read dynamic route values.
- If no `:id` is present, it uses the current user ID.

### `pages/student/StudentCourses.jsx`

- Shows a simple list of student courses.

### `pages/student/StudentMarks.jsx`

- Shows a table of marks.

### `pages/admin/AdminDashboard.jsx`

- Shows admin summary cards.
- Reads student count from `data/users.js`.

### `pages/admin/ManageStudents.jsx`

- Shows a table of sample users.
- Uses `data/users.js`.

### `pages/admin/ManageCourses.jsx`

- Shows a simple list of courses.

### `pages/admin/Reports.jsx`

- Shows a simple reports summary.

---

## Routing and auth concepts used

- `BrowserRouter`: in `main.jsx`, so URLs work normally.
- `Nested routing`: in `routes/AppRoutes.jsx`, student and admin pages are nested.
- `Dynamic routing`: `routes/AppRoutes.jsx` includes `/student/profile/:id` and `pages/student/StudentProfile.jsx` uses `useParams()`.
- `Protected routing`: `components/ProtectedRoute.jsx` blocks protected pages.
- `Programmatic routing`: `components/LoginForm.jsx` uses `useNavigate()`.
- `Lazy loading routing`: `routes/AppRoutes.jsx` uses `React.lazy()` and `App.jsx` uses `Suspense`.

---

## Login users

- admin / 1234
- student1 / 1234
- student2 / 1234

---

## Run the app

In the project folder:

```bash
npm install
npm run dev
```

Then open the URL shown by Vite.

---

## Summary

This project is a simple React login app with student and admin pages. It uses routing, authentication, and lazy loading to keep the app organized and easy to understand.
