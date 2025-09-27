import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle, Shield, Heart, Users } from 'lucide-react';
import { InstalacionItem, SaludOcupacionalControlSocialData } from '../types/formTypes';

const aspectosSaludOcupacionalInstitucion = [
  "Existen extintores de incendios con fechas vigentes de recarga, el manómetro indica que esta presurizado y tiene puesto el pin de seguridad"
];

const aspectosSaludOcupacionalOperador = [
  "Existe botiquín de primeros auxilios con insumos que no se tengan vencidos y que cumple con lo establecido en la normatividad vigente"
];

const aspectosControlSocial = [
  "En la sede educativa existe acta de Socialización del Programa por parte del Operador en donde se haya entregado información al Rector/ Director o Responsable de la sede sobre: i. Condiciones Generales de desarrollo del programa ii.Rutas, frecuencias y horarios de entrega de alimentos iii. Procedimientos de reposición o entrega de faltantes iv. Frecuencias y cantidades entrega elementos de aseo",
  "El comedor escolar tiene publicado en un lugar visible, en material resistente y con información actualizada la Ficha Técnica de Información del PAE.",
  "Existe buzón de sugerencia y afiche de linea de atención en buen estado y en un lugar visible para que los titulares de derechos depositen las observaciones al programa.",
  "Se diligencia diariamente el registro y control de asistencia de los titulares de derecho atendidos o implementan otro mecanismo",
  "En el comedor escolar se cuenta con carpeta PAE con la documentación actualizada"
];

const SaludOcupacionalControlSocialForm: React.FC = () => {
  const [data, setData] = useState<SaludOcupacionalControlSocialData>({
    items: [
      ...aspectosSaludOcupacionalInstitucion.map((aspecto, index) => ({
        id: index + 78,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'salud-institucion'
      })),
      ...aspectosSaludOcupacionalOperador.map((aspecto, index) => ({
        id: index + 79,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'salud-operador'
      })),
      ...aspectosControlSocial.map((aspecto, index) => ({
        id: index + 80,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'control-social'
      }))
    ]
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const itemsPerPage = 4;

  const totalPages = Math.ceil(data.items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.items.slice(startIndex, endIndex);

  // Cálculos para Salud Ocupacional Institución
  const itemsSaludInstitucion = data.items.filter(item => item.categoria === 'salud-institucion');
  const puntajeObtenidoSI = itemsSaludInstitucion.reduce((sum, item) => {
    return sum + (typeof item.puntaje === 'number' ? item.puntaje : 0);
  }, 0);
  const itemsAplicablesSI = itemsSaludInstitucion.filter(item => item.puntaje !== 'NA' && item.puntaje !== 'NO').length;
  const porcentajeSI = itemsAplicablesSI > 0 ? Math.round((puntajeObtenidoSI / itemsAplicablesSI) * 100) : 0;

  // Cálculos para Salud Ocupacional Operador
  const itemsSaludOperador = data.items.filter(item => item.categoria === 'salud-operador');
  const puntajeObtenidoSO = itemsSaludOperador.reduce((sum, item) => {
    return sum + (typeof item.puntaje === 'number' ? item.puntaje : 0);
  }, 0);
  const itemsAplicablesSO = itemsSaludOperador.filter(item => item.puntaje !== 'NA' && item.puntaje !== 'NO').length;
  const porcentajeSO = itemsAplicablesSO > 0 ? Math.round((puntajeObtenidoSO / itemsAplicablesSO) * 100) : 0;

  // Cálculos para Control Social
  const itemsControlSocial = data.items.filter(item => item.categoria === 'control-social');
  const puntajeObtenidoCS = itemsControlSocial.reduce((sum, item) => {
    return sum + (typeof item.puntaje === 'number' ? item.puntaje : 0);
  }, 0);
  const itemsAplicablesCS = itemsControlSocial.filter(item => item.puntaje !== 'NA' && item.puntaje !== 'NO').length;
  const porcentajeCS = itemsAplicablesCS > 0 ? Math.round((puntajeObtenidoCS / itemsAplicablesCS) * 100) : 0;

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
      alert('Evaluación de Salud ocupacional y control social guardada correctamente');
      console.log('Datos de salud ocupacional y control social:', data);
    }
  };

  const getSectionIcon = (categoria: string) => {
    switch (categoria) {
      case 'salud-institucion': return <Shield className="w-4 h-4 text-red-600" />;
      case 'salud-operador': return <Heart className="w-4 h-4 text-pink-600" />;
      case 'control-social': return <Users className="w-4 h-4 text-blue-600" />;
      default: return null;
    }
  };

  const getSectionTitle = (categoria: string) => {
    switch (categoria) {
      case 'salud-institucion': return 'Salud ocupacional Institución';
      case 'salud-operador': return 'Salud ocupacional Operador';
      case 'control-social': return 'Control social';
      default: return '';
    }
  };

  const getSectionColor = (categoria: string) => {
    switch (categoria) {
      case 'salud-institucion': return 'bg-red-100 text-red-800';
      case 'salud-operador': return 'bg-pink-100 text-pink-800';
      case 'control-social': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getResponsable = (categoria: string) => {
    switch (categoria) {
      case 'salud-institucion': return 'Gobernación';
      case 'salud-operador': return operadorSeleccionado;
      case 'control-social': return operadorSeleccionado;
      default: return 'N/A';
    }
  };

  return (
    <div className="space-y-8">
      {/* Tarjetas de resumen separadas por sección - más pequeñas */}
      <div className="space-y-6">
        {/* Sección Salud Ocupacional Institución */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Shield className="w-5 h-5 text-red-600" />
            <h3 className="text-base font-semibold text-gray-800">Salud ocupacional - Institución</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
              <div className="text-center">
                <h4 className="text-xs font-semibold text-blue-800 mb-1">Puntaje Esperado</h4>
                <div className="text-xl font-bold text-blue-600">{itemsAplicablesSI}</div>
                <p className="text-xs text-blue-600">Items aplicables</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200">
              <div className="text-center">
                <h4 className="text-xs font-semibold text-green-800 mb-1">Puntaje Obtenido</h4>
                <div className="text-xl font-bold text-green-600">{puntajeObtenidoSI}</div>
                <p className="text-xs text-green-600">Items cumplidos</p>
              </div>
            </div>
            <div className={`bg-gradient-to-br p-3 rounded-lg border ${
              porcentajeSI >= 80 
                ? 'from-emerald-50 to-emerald-100 border-emerald-200' 
                : porcentajeSI >= 60 
                  ? 'from-yellow-50 to-yellow-100 border-yellow-200'
                  : 'from-red-50 to-red-100 border-red-200'
            }`}>
              <div className="text-center">
                <h4 className={`text-xs font-semibold mb-1 ${
                  porcentajeSI >= 80 ? 'text-emerald-800' : porcentajeSI >= 60 ? 'text-yellow-800' : 'text-red-800'
                }`}>
                  Porcentaje
                </h4>
                <div className={`text-xl font-bold ${
                  porcentajeSI >= 80 ? 'text-emerald-600' : porcentajeSI >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {porcentajeSI}%
                </div>
                <p className={`text-xs ${
                  porcentajeSI >= 80 ? 'text-emerald-600' : porcentajeSI >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  Cumplimiento
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sección Salud Ocupacional Operador */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Heart className="w-5 h-5 text-pink-600" />
            <h3 className="text-base font-semibold text-gray-800">Salud ocupacional - Operador</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
              <div className="text-center">
                <h4 className="text-xs font-semibold text-blue-800 mb-1">Puntaje Esperado</h4>
                <div className="text-xl font-bold text-blue-600">{itemsAplicablesSO}</div>
                <p className="text-xs text-blue-600">Items aplicables</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200">
              <div className="text-center">
                <h4 className="text-xs font-semibold text-green-800 mb-1">Puntaje Obtenido</h4>
                <div className="text-xl font-bold text-green-600">{puntajeObtenidoSO}</div>
                <p className="text-xs text-green-600">Items cumplidos</p>
              </div>
            </div>
            <div className={`bg-gradient-to-br p-3 rounded-lg border ${
              porcentajeSO >= 80 
                ? 'from-emerald-50 to-emerald-100 border-emerald-200' 
                : porcentajeSO >= 60 
                  ? 'from-yellow-50 to-yellow-100 border-yellow-200'
                  : 'from-red-50 to-red-100 border-red-200'
            }`}>
              <div className="text-center">
                <h4 className={`text-xs font-semibold mb-1 ${
                  porcentajeSO >= 80 ? 'text-emerald-800' : porcentajeSO >= 60 ? 'text-yellow-800' : 'text-red-800'
                }`}>
                  Porcentaje
                </h4>
                <div className={`text-xl font-bold ${
                  porcentajeSO >= 80 ? 'text-emerald-600' : porcentajeSO >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {porcentajeSO}%
                </div>
                <p className={`text-xs ${
                  porcentajeSO >= 80 ? 'text-emerald-600' : porcentajeSO >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  Cumplimiento
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sección Control Social */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Users className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-semibold text-gray-800">Control social</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
              <div className="text-center">
                <h4 className="text-xs font-semibold text-blue-800 mb-1">Puntaje Esperado</h4>
                <div className="text-xl font-bold text-blue-600">{itemsAplicablesCS}</div>
                <p className="text-xs text-blue-600">Items aplicables</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200">
              <div className="text-center">
                <h4 className="text-xs font-semibold text-green-800 mb-1">Puntaje Obtenido</h4>
                <div className="text-xl font-bold text-green-600">{puntajeObtenidoCS}</div>
                <p className="text-xs text-green-600">Items cumplidos</p>
              </div>
            </div>
            <div className={`bg-gradient-to-br p-3 rounded-lg border ${
              porcentajeCS >= 80 
                ? 'from-emerald-50 to-emerald-100 border-emerald-200' 
                : porcentajeCS >= 60 
                  ? 'from-yellow-50 to-yellow-100 border-yellow-200'
                  : 'from-red-50 to-red-100 border-red-200'
            }`}>
              <div className="text-center">
                <h4 className={`text-xs font-semibold mb-1 ${
                  porcentajeCS >= 80 ? 'text-emerald-800' : porcentajeCS >= 60 ? 'text-yellow-800' : 'text-red-800'
                }`}>
                  Porcentaje
                </h4>
                <div className={`text-xl font-bold ${
                  porcentajeCS >= 80 ? 'text-emerald-600' : porcentajeCS >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {porcentajeCS}%
                </div>
                <p className={`text-xs ${
                  porcentajeCS >= 80 ? 'text-emerald-600' : porcentajeCS >= 60 ? 'text-yellow-600' : 'text-red-600'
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
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-4">
          <h3 className="text-xl font-semibold text-white">Salud ocupacional y control social</h3>
          <p className="text-emerald-100 text-sm mt-1">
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
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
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
                        ? 'bg-emerald-600 text-white'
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
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Guardar Evaluación de Salud ocupacional y control social
        </button>
      </div>
    </div>
  );
};

export default SaludOcupacionalControlSocialForm;