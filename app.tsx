import React, { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Bills from './components/Bills';
import Loans from './components/Loans';
import ShopCredit from './components/ShopCredit';
import Market from './components/Market';
import AIAdvisor from './components/AIAdvisor';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard key="dashboard" />;
      case 'income': 
        return <Transactions key="income" initialFilter="income" allowedTypes={['income']} />; 
      case 'expense': 
        return <Transactions key="expense" initialFilter="expense" allowedTypes={['expense']} />;
      case 'bills': 
        return <Bills key="bills" />;
      case 'loans': 
        return <Loans key="loans" />;
      case 'shop': 
        return <ShopCredit key="shop" />;
      case 'transactions': 
        return <Transactions key="transactions" initialFilter="all" allowedTypes={['income', 'expense']} />;
      case 'market': 
        return <Market key="market" />;
      case 'ai': 
        return <AIAdvisor key="ai" />;
      case 'settings': 
        return <Settings key="settings" />;
      default: 
        return <Dashboard key="default" />;
    }
  };

  return (
    <FinanceProvider>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </Layout>
    </FinanceProvider>
  );
};

export default App;