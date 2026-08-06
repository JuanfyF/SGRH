import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import { ToastProvider } from "./components/Toast";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./plantilla/Sidebar";
import { TableSkeleton } from "./components/Skeleton";

const LoginPage = lazy(() => import("./auth/LoginPage"));
const ListadoEmpleados = lazy(() => import("./empleados/ListadoEmpleados"));
const AgregarEmpleado = lazy(() => import("./empleados/AgregarEmpleado"));
const EditarEmpleado = lazy(() => import("./empleados/EditarEmpleado"));
const DetalleEmpleado = lazy(() => import("./empleados/DetalleEmpleado"));

function PageLoader() {
  return (
    <div className="page-content">
      <div style={{ marginBottom: 'var(--space-2xl)' }}>
        <div className="skeleton" style={{ height: 32, width: 200, marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 16, width: 300 }} />
      </div>
      <div className="card">
        <table className="data-table">
          <TableSkeleton rows={5} cols={4} />
        </table>
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <a href="#main-content" className="skip-link">
              Saltar al contenido principal
            </a>
            <Routes>
              <Route path="/login" element={
                <Suspense fallback={<PageLoader />}>
                  <LoginPage />
                </Suspense>
              } />
              <Route path="/*" element={
                <ProtectedRoute>
                  <div className="app-layout">
                    <Sidebar />
                    <main className="main-content" id="main-content" tabIndex="-1">
                      <Suspense fallback={<PageLoader />}>
                        <Routes>
                          <Route path="/" element={<ListadoEmpleados />} />
                          <Route path="/agregar" element={<AgregarEmpleado />} />
                          <Route path="/editar/:id" element={<EditarEmpleado />} />
                          <Route path="/detalle/:id" element={<DetalleEmpleado />} />
                        </Routes>
                      </Suspense>
                    </main>
                  </div>
                </ProtectedRoute>
              } />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
