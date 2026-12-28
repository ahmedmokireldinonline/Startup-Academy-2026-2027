import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import GlobalChrome from "./components/GlobalChrome";
import { ThemeProvider } from "./contexts/ThemeContext";

const Home = lazy(() => import("./pages/Home"));
const Programs = lazy(() => import("./pages/Programs"));
const Register = lazy(() => import("./pages/Register"));
const Investors = lazy(() => import("./pages/Investors"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));
const Account = lazy(() => import("./pages/Account"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const About = lazy(() => import("./pages/About"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const Books = lazy(() => import("./pages/Books"));
const Databases = lazy(() => import("./pages/Databases"));
const FinancialModel = lazy(() => import("./pages/FinancialModel"));
const FinancialAnalysis = lazy(() => import("./pages/FinancialAnalysis"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function RouteFallback() {
  return <div className="route-loading" role="status" aria-live="polite"><span className="route-loading-dot" /> Loading…</div>;
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/register"} component={Register} />
      <Route path={"/programs"} component={Programs} />
      <Route path={"/investors"} component={Investors} />
      <Route path={"/books"} component={Books} />
      <Route path={"/databases"} component={Databases} />
      <Route path={"/financial-model"} component={FinancialModel} />
      <Route path={"/financial-analysis"} component={FinancialAnalysis} />
      <Route path={"/privacy"} component={() => <LegalPage kind="privacy" />} />
      <Route path={"/terms"} component={() => <LegalPage kind="terms" />} />
      <Route path={"/data-policy"} component={() => <LegalPage kind="data" />} />
      <Route path={"/about"} component={About} />
      <Route path={"/account"} component={Account} />
      <Route path={"/dashboard"} component={UserDashboard} />
      <Route path={"/admin/login"} component={AdminLogin} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/control"} component={AdminDashboard} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.getElementById("seo-content")?.remove();
  }, []);
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Suspense fallback={<RouteFallback />}>
            <Router />
          </Suspense>
          <GlobalChrome />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
