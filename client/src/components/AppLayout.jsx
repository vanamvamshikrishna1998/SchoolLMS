import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from './Header'; // Import the Header component

const AppLayout = ({ children }) => {
  // Mock user data, this would come from an auth context in a real app
  const user = {
    name: 'Admin Name',
    role: 'Administrator',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi3qJiqJTgfEWD4uOoOhI1jg4x-VS26FyE1Ubcfu995tpusYejfTzqkeDvIe-7LDTwJjOyIpsF-fJwjsv15DSIZaXuKSvfwpPpFFY96a9jHRRJ-JfoTg37Ox71sXRr-aiS2orAznzPhTxVVKTCnMoevrgU1rBfPhHDZQ73APiXc796J_6lfZ7V-7Aq3oZ17ioWCy03B_o7YVKkXWBI3PSomiwVPI1fK6pCALJVq_4ZfZHsg4Fp0VOnFQVuuf1_PlwB1UD8EWcqqwc'
  };

  const navLinks = [
    { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { to: '/students', icon: 'school', label: 'Classes' },
    // Add other nav links here as we build the pages
  ];

  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark">
      <aside className="flex h-screen flex-col justify-between bg-white dark:bg-background-dark border-r border-gray-200 dark:border-gray-800 p-4 w-64 sticky top-0">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("${user.avatarUrl}")` }}></div>
            <div className="flex flex-col">
              <h1 className="text-gray-900 dark:text-white text-base font-medium leading-normal">{user.name}</h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">{user.role}</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2 mt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary/10 dark:bg-primary/20 text-primary'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`
                }
              >
                <span className="material-symbols-outlined">{link.icon}</span>
                <p className="text-sm font-medium">{link.label}</p>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-1">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800" href="#">
            <span className="material-symbols-outlined">settings</span>
            <p className="text-sm font-medium">Settings</p>
          </a>
           <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800" href="/login">
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium">Logout</p>
          </a>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
