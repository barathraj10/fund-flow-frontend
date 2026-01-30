import { Outlet, Link } from 'react-router-dom';
import { Wallet } from 'lucide-react';

const AuthLayout = () => {
    return (
        <div className="min-h-screen flex bg-light text-dark">
            {/* Left Side - Hero/Branding */}
            <div className="hidden bg-gradient-to-br from-[#3f0377] to-secondary  bgImage lg:flex w-1/2  relative items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 text-center px-10">
                    <div className="mb-6 flex justify-center">
                        <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl">
                            <Wallet size={64} className="text-white" />
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold mb-4">Money Manager</h1>
                    <p className="text-xl text-white/90">
                        Take control of your finances with ease. Track, analyze, and save.
                    </p>
                </div>
                {/* Abstract Shapes */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl translate-x-1/3 translate-y-1/3"></div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative">
                {/* Mobile Header */}
                <div className="lg:hidden absolute top-8 left-8 flex items-center gap-2">
                    <div className="p-2 bg-primary rounded-lg text-white">
                        <Wallet size={24} />
                    </div>
                    <span className="text-xl font-bold text-dark">Money Manager</span>
                </div>

                <div className="w-full max-w-md">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
