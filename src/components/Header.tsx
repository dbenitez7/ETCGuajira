import React from 'react';
import { CheckSquare } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center space-x-3">
          <CheckSquare className="w-8 h-8 text-blue-200" />
          <div>
            <h1 className="text-xl font-bold leading-tight">
              SOFTWARE DE VERIFICACIÓN PARA COMEDORES ESCOLARES
            </h1>
            <p className="text-blue-200 text-sm font-medium">
              PROGRAMA DE ALIMENTACIÓN ESCOLAR – PAE RACIÓN PREPARADA EN SITIO ZONA URBANA Y RURAL
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;