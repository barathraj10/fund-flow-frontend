import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    ArrowRightLeft,
    LogOut,
    Menu,
    X,
    Wallet
} from 'lucide-react';
import { cn } from '../lib/utils';

const SidebarItem = ({ icon: Icon, label, to, active, onClick }) => (
    <Link
        to={to}
        onClick={onClick}
        className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
            active
                ? "bg-purple-900 text-white shadow-lg shadow-primary/25"
                : "text-purple-900 hover:bg-white hover:text-purple-900 hover:shadow-md"
        )}
    >
        <Icon size={20} />
        <span>{label}</span>
    </Link>
);

const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className="min-h-screen bg-purple-100 flex">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gray-50/50 lg:bg-transparent border-r lg:border-none border-gray-200 p-6 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0",
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex items-center gap-3 px-2 mb-10">
                    <div className="p-2 bg-primary rounded-lg text-white">
                        <Wallet size={24} />
                    </div>
                    <span className="text-xl font-bold text-dark">Money Manager</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem
                        icon={LayoutDashboard}
                        label="Transactions"
                        to="/"
                        active={location.pathname === '/'}
                        onClick={() => setSidebarOpen(false)}
                    />
                    <SidebarItem
                        icon={ArrowRightLeft}
                        label="Dashboard"
                        to="/dashboard"
                        active={location.pathname === '/dashboard'}
                        onClick={() => setSidebarOpen(false)}
                    />
                </nav>

                <div className="mt-auto pt-6 border-t border-gray-200/50">
                    <div className="flex items-center gap-3 px-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold">
                            {user?.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-dark truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 overflow-auto h-screen">
                {/* Mobile Header */}
                <header className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-30">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary rounded text-white">
                            <Wallet size={18} />
                        </div>
                        <span className="font-bold text-dark">Money Manager</span>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </header>

                <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
