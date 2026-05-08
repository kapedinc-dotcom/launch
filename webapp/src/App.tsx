import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { GuestRoute } from "@/components/GuestRoute";
import LandingPage from "@/pages/LandingPage";
import Login from "@/pages/Login";
import VerifyOtp from "@/pages/VerifyOtp";
import DashboardOverview from "@/pages/DashboardOverview";
import DirectoryTracker from "@/pages/DirectoryTracker";
import DirectoryDetail from "@/pages/DirectoryDetail";
import BadgeWallManager from "@/pages/BadgeWallManager";
import DirectoryTrackerFeature from "@/pages/DirectoryTrackerFeature";
import BadgeWallFeature from "@/pages/BadgeWallFeature";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/verify-otp"
            element={
              <GuestRoute>
                <VerifyOtp />
              </GuestRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardOverview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tracker"
            element={
              <ProtectedRoute>
                <DirectoryTracker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tracker/:id"
            element={
              <ProtectedRoute>
                <DirectoryDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/badge-wall"
            element={
              <ProtectedRoute>
                <BadgeWallManager />
              </ProtectedRoute>
            }
          />
          <Route path="/features/directory-tracker" element={<DirectoryTrackerFeature />} />
          <Route path="/features/badge-wall" element={<BadgeWallFeature />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
