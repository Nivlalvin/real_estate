// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Auth/Login';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import ManagerDashboard from './pages/Dashboard/ManagerDashboard';
import AgentDashboard from './pages/Dashboard/AgentDashboard';
import HomePage from './pages/Home/HomePage';
import PropertyList from './pages/Properties/PropertyList';
import PropertyCreateEdit from './pages/Properties/PropertyCreateEdit';
import AgentList from './pages/Agents/AgentList';
import AgentCreateEdit from './pages/Agents/AgentCreateEdit';
import LeadList from './pages/Leads/LeadList';
import LeadCreateEdit from './pages/Leads/LeadCreateEdit';
import ClientList from './pages/Clients/ClientList';
import ClientCreateEdit from './pages/Clients/ClientCreateEdit';
import PropertyDetail from './pages/Properties/PropertyDetail';
import AgentDetail from './pages/Agents/AgentDetail';
import LeadDetail from './pages/Leads/LeadDetail';
import ClientDetail from './pages/Clients/ClientDetail';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import ProfilePage from './pages/Profile/ProfilePage';
import { setupInterceptors } from './services/api';

// ProtectedRoute fix: wait for auth to load before redirect
const ProtectedRoute = ({ children, roles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-gray-500 dark:text-gray-400">Checking permissions...</p>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const userRoleLower = user.role?.toLowerCase();
    if (roles && !roles.map(role => role.toLowerCase()).includes(userRoleLower)) {
        return <Navigate to="/unauthorized" replace />; // Optional: add Unauthorized page
    }

    return children;
};

// Interceptor setup
const InterceptorSetup = () => {
    const navigate = useNavigate();

    useEffect(() => {
        setupInterceptors(navigate);
    }, [navigate]);

    return null;
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <InterceptorSetup />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<HomePage />} />

                    {/* Dashboards */}
                    <Route path="/dashboard/admin" element={
                        <ProtectedRoute roles={['Admin']}><AdminDashboard /></ProtectedRoute>
                    } />
                    <Route path="/dashboard/manager" element={
                        <ProtectedRoute roles={['Admin', 'Manager']}><ManagerDashboard /></ProtectedRoute>
                    } />
                    <Route path="/dashboard/agent" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><AgentDashboard /></ProtectedRoute>
                    } />

                    {/* Properties */}
                    <Route path="/properties" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><PropertyList /></ProtectedRoute>
                    } />
                    <Route path="/properties/create" element={
                        <ProtectedRoute roles={['Admin', 'Manager']}><PropertyCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/properties/edit/:id" element={
                        <ProtectedRoute roles={['Admin', 'Manager']}><PropertyCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/properties/:id" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><PropertyDetail /></ProtectedRoute>
                    } />

                    {/* Agents */}
                    <Route path="/agents" element={
                        <ProtectedRoute roles={['Admin']}><AgentList /></ProtectedRoute>
                    } />
                    <Route path="/agents/create" element={
                        <ProtectedRoute roles={['Admin']}><AgentCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/agents/edit/:id" element={
                        <ProtectedRoute roles={['Admin']}><AgentCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/agents/:id" element={
                        <ProtectedRoute roles={['Admin']}><AgentDetail /></ProtectedRoute>
                    } />

                    {/* Leads */}
                    <Route path="/leads" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><LeadList /></ProtectedRoute>
                    } />
                    <Route path="/leads/create" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><LeadCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/leads/edit/:id" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><LeadCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/leads/:id" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><LeadDetail /></ProtectedRoute>
                    } />

                    {/* Clients */}
                    <Route path="/clients" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><ClientList /></ProtectedRoute>
                    } />
                    <Route path="/clients/create" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><ClientCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/clients/edit/:id" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><ClientCreateEdit /></ProtectedRoute>
                    } />
                    <Route path="/clients/:id" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><ClientDetail /></ProtectedRoute>
                    } />

                    {/* Analytics */}
                    <Route path="/analytics" element={
                        <ProtectedRoute roles={['Admin', 'Manager']}><AnalyticsPage /></ProtectedRoute>
                    } />

                    {/* Profile */}
                    <Route path="/profile" element={
                        <ProtectedRoute roles={['Admin', 'Manager', 'Agent']}><ProfilePage /></ProtectedRoute>
                    } />

                    {/* Unauthorized */}
                    <Route path="/unauthorized" element={
                        <div className="flex flex-col items-center justify-center min-h-screen">
                            <h1 className="text-3xl font-bold mb-4">Unauthorized</h1>
                            <p className="text-gray-600 mb-6">You do not have permission to access this page.</p>
                            <a href="/" className="text-blue-500 hover:underline">Go back home</a>
                        </div>
                    } />

                    {/* 404 fallback */}
                    <Route path="*" element={<div>404 Not Found</div>} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
