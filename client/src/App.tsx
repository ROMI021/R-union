import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import DashboardLayout from "./components/DashboardLayout";
import MembersPage from "./pages/Members";
import ContributionsPage from "./pages/Contributions";
import AidsPage from "./pages/Aids";
import DisbursementsPage from "./pages/Disbursements";
import ReportsPage from "./pages/Reports";
import SettingsPage from "./pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={() => (
        <DashboardLayout>
          <Home />
        </DashboardLayout>
      )} />
      <Route path="/members" component={() => (
        <DashboardLayout>
          <MembersPage />
        </DashboardLayout>
      )} />
      <Route path="/contributions" component={() => (
        <DashboardLayout>
          <ContributionsPage />
        </DashboardLayout>
      )} />
      <Route path="/aids" component={() => (
        <DashboardLayout>
          <AidsPage />
        </DashboardLayout>
      )} />
      <Route path="/disbursements" component={() => (
        <DashboardLayout>
          <DisbursementsPage />
        </DashboardLayout>
      )} />
      <Route path="/reports" component={() => (
        <DashboardLayout>
          <ReportsPage />
        </DashboardLayout>
      )} />
      <Route path="/settings" component={() => (
        <DashboardLayout>
          <SettingsPage />
        </DashboardLayout>
      )} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
