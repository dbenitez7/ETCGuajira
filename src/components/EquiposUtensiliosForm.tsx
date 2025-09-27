import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle, Wrench, Building2 } from 'lucide-react';
import { InstalacionItem, EquiposUtensiliosData } from '../types/formTypes';

const aspectosEntidadTerritorial = [
  "Los utensilios tales como tablas, cucharas, ollas y demás menaje están fabricados con materiales sanitarios, resistentes a la corrosión de fácil limpieza y desinfección.",
  "Los recipientes donde se les provee los alimentos a los titulares de derecho son de material lavable y fácil desinfección",
  "El comedor escolar cuenta con gramera y tazas medidoras",
  "El comedor cuenta con termómetro para medir temperatura de preparaciones",
  "El comedor cuenta con termómetro para medir temperatura de refrigeración y congelación",
  "El equipo y menaje con que cuenta el comedor escolar es suficiente para la atención de la totalidad de titulares de derecho."
];

const aspectosOperador = [
  "Existen manuales y registros para servicio de mantenimiento preventivo y correctivo de equipos de acuerdo a lo establecido en la resolución. (Hoja de vida de los equipos, cronogramas de mantenimiento, responsables )",
  "Las neveras, congeladores y demás equipos de almacenamiento cuentan con controles y registro de temperatura.",
  "En el servicio de alimentacion o en la sede educativa existe copia del inventario del Comedor Escolar con una actualización no mayor a 1 año debidamente firmado por el Rector/Director o Responsable del PAE en la Sede Educativa y el Operador"
];

const EquiposUtensiliosForm: React.FC = () => {
  const [data, setData] = useState<EquiposUtensiliosData>({
    items: [
      ...aspectosEntidadTerritorial.map((aspecto, index) => ({
        id: index + 69,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'entidad-territorial'
      })),
      ...aspectosOperador.map((aspecto, index) => ({
        id: index + 75,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'operador'
      }))
    ]
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(data.items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.items.slice(startIndex, endIndex);

  // Cálculos para Entidad Territorial
  const itemsEntidadTerritorial = data.items.filter(item => item.categoria === 'entidad-territorial');
  const puntajeObtenidoET = itemsEntidadTerritorial.reduce((sum, item) => {
    return sum + (typeof item.puntaje === 'number' ? item.puntaje : 0);
  }, 0);
  const itemsAplicablesET = itemsEntidadTerritorial.filter(item => item.puntaje !== 'NA' && item.puntaje !== 'NO').length;
  const porcentajeET = itemsAplicablesET > 0 ? Math.round((puntajeObtenidoET / itemsAplicablesET) * 100) : 0;

  // Cálculos para Operador
  const itemsOperador = data.items.filter(item => item.categoria === 'operador');
  const puntajeObtenidoOp = itemsOperador.reduce((sum, item) => {
    return sum + (typeof item.puntaje === 'number' ? item.puntaje : 0);
  }, 0);
  const itemsAplicablesOp = itemsOperador.filter(item => item.puntaje !== 'NA' && item.puntaje !== 'NO').length;
  const porcentajeOp = itemsAplicablesOp > 0 ? Math.round((puntajeObtenidoOp / itemsAplicablesOp) * 100) : 0;

  // Obtener operador del localStorage
  const operadorSeleccionado = localStorage.getItem('operadorSeleccionado') || 'Operador';

  const updateItem = (id: number, field: keyof InstalacionItem, value: any) => {
    setData(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const validateForm = () => {
    const newErrors: string[] = [];
    
    data.items.forEach(item => {
      if (item.puntaje === null) {
        newErrors.push(`Item ${item.id}: Debe asignar un puntaje`);
      }
      if (item.puntaje === 0 && !item.incumplimiento.trim()) {
        newErrors.push(`Item ${item.id}: Debe describir el incumplimiento cuando el puntaje es 0`);
      }
    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      alert('Evaluación de Equipos y utensilios guardada correctamente');
      console.log('Datos de equipos y utensilios:', data);
    }
  };

  const getSectionIcon = (categoria: string) => {
    switch (categoria) {
      case 'entidad-territorial': return <Building2 className="w-5 h-5 text-blue-600" />;
      case 'operador': return <Wrench className="w-5 h-5 text-green-600" />;
      default: return null;
    }
  };

  const getSectionTitle = (categoria: string) => {
    switch (categoria) {
      case 'entidad-territorial': return 'Entidad Territorial';
      case 'operador': return 'Operador';
      default: return '';
    }
  };

  const getSectionColor = (categoria: string) => {
    switch (categoria) {
      case 'entidad-territorial': return 'bg-blue-100 text-blue-800';
      case 'operador': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getResponsable = (categoria: string) => {
    switch (categoria) {
      case 'entidad-territorial': return 'Gobernación';
      case 'operador': return operadorSeleccionado;
      default: return 'N/A';
    }
  };

  return (
    <div className="space-y-8">
      {/* Tarjetas de resumen separadas por sección */}
      <div className="space-y-6">
        {/* Sección Entidad Territorial */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Building2 className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-800">Equipos y utensilios - Entidad Territorial</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="text-center">
                <h4 className="text-sm font-semibold text-blue-800 mb-1">Puntaje Esperado</h4>
                <div className="text-2xl font-bold text-blue-600">{itemsAplicablesET}</div>
                <p className="text-xs text-blue-600">Items aplicables</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
              <div className="text-center">
                <h4 className="text-sm font-semibold text-green-800 mb-1">Puntaje Obtenido</h4>
                <div className="text-2xl font-bold text-green-600">{puntajeObtenidoET}</div>
                <p className="text-xs text-green-600">Items cumplidos</p>
              </div>
            </div>
            <div className={`bg-gradient-to-br p-4 rounded-xl border ${
              porcentajeET >= 80 
                ? 'from-emerald-50 to-emerald-100 border-emerald-200' 
                : porcentajeET >= 60 
                  ? 'from-yellow-50 to-yellow-100 border-yellow-200'
                  : 'from-red-50 to-red-100 border-red-200'
            }`}>
              <div className="text-center">
                <h4 className={`text-sm font-semibold mb-1 ${
                  porcentajeET >= 80 ? 'text-emerald-800' : porcentajeET >= 60 ? 'text-yellow-800' : 'text-red-800'
                }`}>
                  Porcentaje
                </h4>
                <div className={`text-2xl font-bold ${
                  porcentajeET >= 80 ? 'text-emerald-600' : porcentajeET >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {porcentajeET}%
                </div>
                <p className={`text-xs ${
                  porcentajeET >= 80 ? 'text-emerald-600' : porcentajeET >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  Cumplimiento
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sección Operador */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Wrench className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">Equipos y utensilios - Operador</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="text-center">
                <h4 className="text-sm font-semibold text-blue-800 mb-1">Puntaje Esperado</h4>
                <div className="text-2xl font-bold text-blue-600">{itemsAplicablesOp}</div>
                <p className="text-xs text-blue-600">Items aplicables</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
              <div className="text-center">
                <h4 className="text-sm font-semibold text-green-800 mb-1">Puntaje Obtenido</h4>
                <div className="text-2xl font-bold text-green-600">{puntajeObtenidoOp}</div>
                <p className="text-xs text-green-600">Items cumplidos</p>
              </div>
            </div>
            <div className={`bg-gradient-to-br p-4 rounded-xl border ${
              porcentajeOp >= 80 
                ? 'from-emerald-50 to-emerald-100 border-emerald-200' 
                : porcentajeOp >= 60 
                  ? 'from-yellow-50 to-yellow-100 border-yellow-200'
                  : 'from-red-50 to-red-100 border-red-200'
            }`}>
              <div className="text-center">
                <h4 className={`text-sm font-semibold mb-1 ${
                  porcentajeOp >= 80 ? 'text-emerald-800' : porcentajeOp >= 60 ? 'text-yellow-800' : 'text-red-800'
                }`}>
                  Porcentaje
                </h4>
                <div className={`text-2xl font-bold ${
                  porcentajeOp >= 80 ? 'text-emerald-600' : porcentajeOp >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {porcentajeOp}%
                </div>
                <p className={`text-xs ${
                  porcentajeOp >= 80 ? 'text-emerald-600' : porcentajeOp >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  Cumplimiento
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Errores de validación */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h4 className="text-red-800 font-medium mb-2">Campos pendientes por diligenciar:</h4>
              <ul className="text-red-700 text-sm space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tabla de evaluación */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-600 to-slate-700 px-6 py-4">
          <h3 className="text-xl font-semibold text-white">Equipos y utensilios</h3>
          <p className="text-slate-100 text-sm mt-1">
            Página {currentPage} de {totalPages} • Items {startIndex + 1}-{Math.min(endIndex, data.items.length)} de {data.items.length}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Item
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Sección
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Responsable
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Aspecto a evaluar
                </th>
                <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Puntaje
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Describa claramente el incumplimiento evidenciado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-slate-100 text-slate-800 rounded-full text-sm font-semibold">
                      {item.id}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getSectionColor(item.categoria)}`}>
                      {getSectionIcon(item.categoria)}
                      <span>{getSectionTitle(item.categoria)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      {getResponsable(item.categoria)}
                    </span>
                  </td>
                  <td className="px-4 py-4 max-w-md">
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {item.aspecto}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="grid grid-cols-2 gap-2 max-w-32 mx-auto">
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, 'puntaje', 1)}
                        className={`w-12 h-12 rounded-lg font-bold text-2xl transition-all duration-200 ${
                          item.puntaje === 1
                            ? 'bg-green-500 text-white shadow-lg transform scale-105'
                            : 'bg-gray-100 text-gray-400 hover:bg-green-100 hover:text-green-600'
                        }`}
                      >
                        1
                      </button>
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, 'puntaje', 0)}
                        className={`w-12 h-12 rounded-lg font-bold text-2xl transition-all duration-200 ${
                          item.puntaje === 0
                            ? 'bg-red-500 text-white shadow-lg transform scale-105'
                            : 'bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-600'
                        }`}
                      >
                        0
                      </button>
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, 'puntaje', 'NA')}
                        className={`w-12 h-12 rounded-lg font-bold text-sm transition-all duration-200 ${
                          item.puntaje === 'NA'
                            ? 'bg-gray-500 text-white shadow-lg transform scale-105'
                            : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
                        }`}
                      >
                        NA
                      </button>
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, 'puntaje', 'NO')}
                        className={`w-12 h-12 rounded-lg font-bold text-sm transition-all duration-200 ${
                          item.puntaje === 'NO'
                            ? 'bg-yellow-500 text-white shadow-lg transform scale-105'
                            : 'bg-gray-100 text-gray-400 hover:bg-yellow-100 hover:text-yellow-600'
                        }`}
                      >
                        NO
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <textarea
                      value={item.incumplimiento}
                      onChange={(e) => updateItem(item.id, 'incumplimiento', e.target.value)}
                      disabled={item.puntaje !== 0}
                      placeholder={item.puntaje === 0 ? "Describa el incumplimiento..." : item.puntaje === 'NA' ? "No aplica" : item.puntaje === 'NO' ? "No observado" : "No aplica cuando cumple"}
                      className={`w-full p-3 border rounded-lg resize-none transition-all duration-200 ${
                        item.puntaje === 0
                          ? 'border-red-300 focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white'
                          : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                      rows={3}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Mostrando {startIndex + 1} a {Math.min(endIndex, data.items.length)} de {data.items.length} items
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Anterior
              </button>
              
              <div className="flex space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      currentPage === page
                        ? 'bg-slate-600 text-white'
                        : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                Siguiente
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Botón de envío */}
      <div className="flex justify-end pt-6 border-t border-gray-200">
        <button
          type="submit"
          onClick={handleSubmit}
          className="bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
        >
          Guardar Evaluación de Equipos y utensilios
        </button>
      </div>
    </div>
  );
};

export default EquiposUtensiliosForm;