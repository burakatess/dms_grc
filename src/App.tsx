import { Suspense } from "react";
import { Routes, Route, Navigate, useParams } from "react-router-dom";
import Dashboard from "./components/dashboard/Dashboard";
import DocumentRepository from "./components/documents/DocumentRepository";
import DocumentView from "./components/documents/DocumentView";
import DocumentViewer from "./components/documents/DocumentViewer";
import WorkflowApprovals from "./components/workflow/WorkflowApprovals";
import WorkflowDesigner from "./components/workflow/WorkflowDesigner";
import ComplianceDashboard from "./components/compliance/ComplianceDashboard";
import AdminPanel from "./components/admin/AdminPanel";
import SmartSearch from "./components/search/SmartSearch";
import ESignatureArchive from "./components/archive/ESignatureArchive";
import Home from "./components/home";
import GRCDashboard from "./components/grc/GRCDashboard";
import FindingsManagement from "./components/grc/FindingsManagement";
import FindingDetail from "./components/grc/FindingDetail";
import AuditControlManagement from "./components/grc/AuditControlManagement";
import ReportsDashboard from "./components/grc/reports/ReportsDashboard";
import GRCAdminPanel from "./components/grc/admin/AdminPanel";
import AppSwitcher from "./components/AppSwitcher";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { AuthProvider } from "./contexts/AuthContext";
import { AppProvider, useApp } from "./contexts/AppContext";
import FindingCreate from "./components/grc/FindingCreate";

// Wrapper component for DocumentViewer to handle route params
const DocumentViewerWrapper = () => {
  const { id } = useParams();
  return <DocumentViewer documentId={id || ""} />;
};

// Main content router based on app mode
const AppContent = () => {
  const { appMode } = useApp();

  return (
    <>
      <AppSwitcher />
      <div className="pt-12">
        {appMode === "DYS" ? (
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/documents" element={<DocumentRepository />} />
            <Route path="/documents/:id" element={<DocumentView />} />
            <Route path="/documents/:id/viewer" element={<DocumentViewerWrapper />} />
            <Route path="/search" element={<SmartSearch />} />
            <Route path="/approvals" element={<WorkflowApprovals />} />
            <Route path="/workflows" element={<WorkflowDesigner />} />
            <Route path="/esignature" element={<ESignatureArchive />} />
            <Route path="/compliance" element={<ComplianceDashboard />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        ) : (
          <Routes>
            <Route path="/" element={<GRCDashboard />} />
            <Route path="/grc" element={<GRCDashboard />} />
            <Route path="/grc/dashboard" element={<GRCDashboard />} />
            <Route path="/grc/findings" element={<FindingsManagement />} />
            <Route path="/grc/findings/new" element={<FindingCreate key="new" />} />
            <Route path="/grc/findings/:id" element={<FindingDetail />} />
            <Route path="/grc/audit-control" element={<AuditControlManagement />} />
            <Route path="/grc/reports" element={<ReportsDashboard />} />
            <Route path="/grc/admin" element={<GRCAdminPanel />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </div>
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <AppProvider>
            <div className="min-h-screen bg-gray-50">
              <Suspense
                fallback={
                  <div className="flex items-center justify-center min-h-screen">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  </div>
                }
              >
                <AppContent />
              </Suspense>
              <Toaster />
            </div>
          </AppProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;