import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { FirebaseAuthProvider } from "./context/auth-context";

import AttendeeLandingPage from "./pages/attendee-landing-page.tsx";
import OrganizersLandingPage from "./pages/organizers-landing-page.tsx";
import DashboardManageEventPage from "./pages/dashboard-manage-event-page.tsx";
import LoginPage from "./pages/login-page.tsx";
import ProtectedRoute from "./components/protected-route.tsx";
import DashboardListEventsPage from "./pages/dashboard-list-events-page.tsx";
import PublishedEventsPage from "./pages/published-events-page.tsx";
import PurchaseTicketPage from "./pages/purchase-ticket-page.tsx";
import DashboardListTickets from "./pages/dashboard-list-tickets.tsx";
import DashboardPage from "./pages/dashboard-page.tsx";
import DashboardViewTicketPage from "./pages/dashboard-view-ticket-page.tsx";
import DashboardValidateQrPage from "./pages/dashboard-validate-qr-page.tsx";
import MyProfilePage from "./pages/my-profile-page.tsx";
import OrganizerStatsPage from "./pages/organizer-stats-page.tsx";
import AdminDashboardPage from "./pages/admin-dashboard-page.tsx";

const router = createBrowserRouter([
  { path: "/", Component: AttendeeLandingPage },
  { path: "/login", Component: LoginPage },
  { path: "/events/:id", Component: PublishedEventsPage },
  {
    path: "/events/:eventId/purchase/:ticketTypeId",
    element: <ProtectedRoute><PurchaseTicketPage /></ProtectedRoute>,
  },
  { path: "/organizers", Component: OrganizersLandingPage },
  { path: "/dashboard", element: <ProtectedRoute><DashboardPage /></ProtectedRoute> },
  { path: "/dashboard/admin", element: <ProtectedRoute><AdminDashboardPage /></ProtectedRoute> },
  { path: "/dashboard/profile", element: <ProtectedRoute><MyProfilePage /></ProtectedRoute> },
  { path: "/dashboard/stats", element: <ProtectedRoute><OrganizerStatsPage /></ProtectedRoute> },
  { path: "/dashboard/events", element: <ProtectedRoute><DashboardListEventsPage /></ProtectedRoute> },
  { path: "/dashboard/tickets", element: <ProtectedRoute><DashboardListTickets /></ProtectedRoute> },
  { path: "/dashboard/tickets/:id", element: <ProtectedRoute><DashboardViewTicketPage /></ProtectedRoute> },
  { path: "/dashboard/validate-qr", element: <ProtectedRoute><DashboardValidateQrPage /></ProtectedRoute> },
  { path: "/dashboard/events/create", element: <ProtectedRoute><DashboardManageEventPage /></ProtectedRoute> },
  { path: "/dashboard/events/update/:id", element: <ProtectedRoute><DashboardManageEventPage /></ProtectedRoute> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FirebaseAuthProvider>
      <RouterProvider router={router} />
    </FirebaseAuthProvider>
  </StrictMode>,
);

