import React from 'react';

const DashboardPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Visão geral das suas finanças.</p>
      
      {/* Conteúdo do dashboard será adicionado aqui */}
      <div className="mt-8 p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
        <p className="text-center text-gray-500">Componentes do Dashboard em breve...</p>
      </div>
    </div>
  );
};

export default DashboardPage;
