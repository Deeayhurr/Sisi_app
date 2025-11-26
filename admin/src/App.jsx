import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

function ProtectedRoute({ children }) {
    const { token, user } = useAuthStore();
    return token && user?.role === 'admin' ? children : <Navigate to="/login" />;
}

function App() {
    const { token, user, logout } = useAuthStore();
    const isAuthenticated = token && user?.role === 'admin';

    if (!isAuthenticated) {
        return <Login />;
    }

    return (
        <Router>
            <div className="flex">
                <Sidebar />
                <div className="flex-1">
                    <header className="bg-white border-b border-gray-200 px-8 py-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-gray-800">Admin Dashboard</h2>
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-gray-600">
                                    Welcome, {user?.firstName}
                                </span>
                                <button onClick={logout} className="btn btn-secondary text-sm">
                                    Logout
                                </button>
                            </div>
                        </div>
                    </header>

                    <main className="p-8">
                        <Routes>
                            <Route path="/" element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            } />
                            <Route path="/books" element={
                                <ProtectedRoute>
                                    <div className="card">
                                        <h1 className="text-2xl font-bold">Book Management</h1>
                                        <p className="text-gray-600 mt-2">Manage books in the library</p>
                                    </div>
                                </ProtectedRoute>
                            } />
                            <Route path="/users" element={
                                <ProtectedRoute>
                                    <div className="card">
                                        <h1 className="text-2xl font-bold">User Management</h1>
                                        <p className="text-gray-600 mt-2">Manage platform users</p>
                                    </div>
                                </ProtectedRoute>
                            } />
                            <Route path="/marketplace" element={
                                <ProtectedRoute>
                                    <div className="card">
                                        <h1 className="text-2xl font-bold">Marketplace Management</h1>
                                        <p className="text-gray-600 mt-2">Manage marketplace listings and orders</p>
                                    </div>
                                </ProtectedRoute>
                            } />
                            <Route path="/reviews" element={
                                <ProtectedRoute>
                                    <div className="card">
                                        <h1 className="text-2xl font-bold">Reviews Management</h1>
                                        <p className="text-gray-600 mt-2">Moderate user reviews</p>
                                    </div>
                                </ProtectedRoute>
                            } />
                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
}

export default App;
