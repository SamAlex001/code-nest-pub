import React from 'react';
import { Code, Play } from 'lucide-react';

const MobileTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'editor', label: 'Editor', icon: Code },
    { id: 'output', label: 'Output', icon: Play }
  ];

  return (
    <div className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
      <div className="flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 py-3 px-2
                text-sm font-medium transition-all duration-200 min-h-[48px]
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset
                active:bg-gray-600 touch-manipulation
                ${activeTab === tab.id
                  ? 'text-blue-400 bg-gray-700 border-b-2 border-blue-400'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
                }
              `}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
              aria-label={`Switch to ${tab.label}`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MobileTabs;