import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';

interface AppLayoutProps {
  user: User;
  children: React.ReactNode;
  route: string;
}

const AppLayout: React.FC<AppLayoutProps> = ({ user, children, route }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} route={route} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900">
          <div className="container mx-auto px-6 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;