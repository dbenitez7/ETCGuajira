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
  // Divide las pestañas en dos filas
  // Abreviaciones de títulos largos
  const tabLabels = {
    'informacion-preliminar': 'Info Preliminar',
    'instalaciones-fisicas': 'Instalaciones',
    'almacenamiento': 'Almacenamiento',
    'preparacion': 'Preparación',
    'cumplimiento-menus': 'Menús',
    'personal-manipulador': 'Manipuladores',
    'condiciones-saneamiento': 'Saneamiento',
    'equipos-utensilios': 'Equipos',
    'salud-ocupacional-control-social': 'Salud y Control',
    'participacion-control-social-escolar': 'Participación y Control',
  };
  const half = Math.ceil(tabs.length / 2);
  const row1 = tabs.slice(0, half);
  const row2 = tabs.slice(half);

  return (
    <nav className="bg-white shadow-sm rounded-xl mx-2 mt-2 mb-6 p-1 flex flex-col items-center">
      <div className="w-full">
        {[row1, row2].map((row, idx) => (
          <ul key={idx} className={`flex flex-row gap-0 w-full justify-center ${idx === 1 ? 'mt-[2px]' : ''}`}
              style={{ borderBottom: idx === 0 ? '1px solid #e5e7eb' : undefined }}>
            {row.map((tab) => (
              <li key={tab.id} className="flex-1 border-r border-gray-200 last:border-r-0">
                <button
                  onClick={() => onTabChange(tab.id)}
                  className={`w-full px-2 py-2 md:px-4 md:py-2 rounded-none text-sm md:text-base font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:z-10 relative
                    ${activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-md scale-105'
                      : 'bg-gray-50 text-blue-700 hover:bg-blue-100 hover:text-blue-900'}
                  `}
                  style={{ minWidth: '100px', borderRadius: '0' }}
                >
                  {activeTab === tab.id && (
                    <span className="absolute left-2 top-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                  )}
                  <span className="truncate block">{tabLabels[tab.id as keyof typeof tabLabels] || tab.label}</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </nav>
  );
};

export default TabNavigation;