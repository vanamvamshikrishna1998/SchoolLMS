import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-700/50 px-10 py-4 bg-white dark:bg-background-dark sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-[#333333] dark:text-white text-xl font-bold leading-tight">Welcome, Admin!</h2>
      </div>
      <div className="flex flex-1 justify-end gap-4 items-center">
        {/* Search and other icons can be added here later */}
      </div>
    </header>
  );
};

export default Header;
