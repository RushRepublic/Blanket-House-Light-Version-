import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth";
import { ConfirmProvider } from "./confirm";
import Shell from "./Shell";
import LoginPage from "./pages/Login";
import DashboardPage from "./pages/Dashboard";
import BookingsPage from "./pages/Bookings";
import BookingEditorPage from "./pages/BookingEditor";
import PostsPage from "./pages/Posts";
import PostEditorPage from "./pages/PostEditor";
import AccountPage from "./pages/Account";
import "./admin.css";

// Served at /admin on the website. While developing the admin on its own (Vite), it lives at /admin-app.
const basename = import.meta.env.DEV ? "/admin-app" : "/admin";

const router = createBrowserRouter(
  [
    { path: "/login", element: <LoginPage /> },
    {
      path: "/",
      element: <Shell />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: "bookings", element: <BookingsPage /> },
        { path: "bookings/new", element: <BookingEditorPage /> },
        { path: "bookings/:id", element: <BookingEditorPage /> },
        { path: "posts", element: <PostsPage /> },
        { path: "posts/new", element: <PostEditorPage /> },
        { path: "posts/:id", element: <PostEditorPage /> },
        { path: "account", element: <AccountPage /> },
      ],
    },
    { path: "*", element: <Navigate to="/" replace /> },
  ],
  { basename },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <ConfirmProvider>
        <RouterProvider router={router} />
      </ConfirmProvider>
    </AuthProvider>
  </StrictMode>,
);
