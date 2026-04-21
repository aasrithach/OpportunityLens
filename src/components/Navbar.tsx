import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { Telescope, User, LogIn, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Login', path: '/login', icon: LogIn },
    { name: 'Register', path: '/register', icon: User },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-indigo-600 rounded-lg group-hover:rotate-12 transition-transform">
                <Telescope className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                OppLens
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={clsx(
                    'flex items-center gap-2 text-sm font-medium transition-colors hover:text-indigo-600',
                    isActive ? 'text-indigo-600' : 'text-gray-500'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}
          </div>
          
          <div className="md:hidden">
            {/* Mobile menu toggle could go here, keeping it minimal for now */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
