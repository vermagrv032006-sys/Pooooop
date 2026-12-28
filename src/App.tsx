import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AppDownloadPage } from './pages/AppDownloadPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { GiftCodePage } from './pages/GiftCodePage';
import { DepositWithdrawalPage } from './pages/DepositWithdrawalPage';
import { LiveCasinoPage } from './pages/LiveCasinoPage';
import { AgentPage } from './pages/AgentPage';
import { CustomerCarePage } from './pages/CustomerCarePage';
import { AllAppsPage } from './pages/AllAppsPage';
import { ViviWinDownloadPage, ViviWinLoginPage } from './pages/ViviWinPages';
import { BlogListPage, BlogPostPage } from './pages/BlogPages';
import {
  AboutPage,
  ContactPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ResponsibleGamingPage,
  TermsPage,
} from './pages/InfoPages';

interface ErrorState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] px-6 text-center">
          <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 space-y-3">
            <h1 className="text-xl font-extrabold text-[#0B3A7A]">Something went wrong</h1>
            <p className="text-sm text-slate-600">
              Please refresh the page to reload POP717 Hub.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0D6EBD] px-5 py-2 text-sm font-semibold text-white"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/app-download" element={<AppDownloadPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/gift-code" element={<GiftCodePage />} />
            <Route path="/deposit-withdrawal" element={<DepositWithdrawalPage />} />
            <Route path="/live-casino" element={<LiveCasinoPage />} />
            <Route path="/agent" element={<AgentPage />} />
            <Route path="/customer-care" element={<CustomerCarePage />} />
            <Route path="/all-apps" element={<AllAppsPage />} />
            <Route path="/vivi-win-game-download" element={<ViviWinDownloadPage />} />
            <Route path="/vivi-win-login-register" element={<ViviWinLoginPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/responsible-gaming" element={<ResponsibleGamingPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppErrorBoundary>
  );
}

export default App;
