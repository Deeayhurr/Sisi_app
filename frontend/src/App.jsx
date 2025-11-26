import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import VoiceControl from './components/voice/VoiceControl';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Library from './pages/Library';
import Marketplace from './pages/Marketplace';

// Protected Route component
function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
    const { isAuthenticated } = useAuth();

    return (
        <Router>
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/library" element={<Library />} />
                        <Route path="/marketplace" element={<Marketplace />} />
                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <div className="container mx-auto px-4 py-8">
                                    <h1 className="text-3xl font-bold">Profile (Coming Soon)</h1>
                                </div>
                            </ProtectedRoute>
                        } />
                    </Routes>
                </main>
                <Footer />

                {/* Voice Control - only show when authenticated */}
                {isAuthenticated && <VoiceControl />}
            </div>
        </Router>
    );
}

export default App;
