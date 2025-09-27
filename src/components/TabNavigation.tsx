import React from 'react';

interface Tab {
  id: string;
  label: string;
  component: React.ReactNode;
}

interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="flex flex-wrap justify-start gap-2 px-4 py-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative px-6 py-3 rounded-full text-sm font-semibold shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:z-10
              ${activeTab === tab.id
                ? 'bg-blue-600 text-white scale-105 shadow-lg'
                : 'bg-white text-blue-700 hover:bg-blue-100 hover:text-blue-900 border border-blue-200'}
            `}
            style={{ minWidth: '180px' }}
          >
            {activeTab === tab.id && (
              <span className="absolute left-2 top-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
            )}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;