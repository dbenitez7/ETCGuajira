import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle, Droplets, Sparkles, Trash2, Bug } from 'lucide-react';
import { InstalacionItem, CondicionesSaneamientoData } from '../types/formTypes';

const aspectosLimpiezaDesinfeccion = [
  "Se cuenta con un programa de limpieza y desinfección, con procedimientos escritos claros y de fácil comprensión para el personal manipulador de alimentos. se llevan registros de las actividades conforme a las especificaciones del PSB.",
  "Los productos de aseo son suficientes y estos son almacenados y manipulados con seguridad (protegidos, ventilados, con fichas técnicas, concentraciones, modo preparación, empleo y rotación )",
  "Las cantidades de productos de limpieza y desinfección están acordes a lo requerido para las operaciones de limpieza y desinfección.",
  "Las materias primas como verduras, hortalizas y frutas se lavan y/o desinfectan antes de su preparación",
  "Los productos de aseo se almacenan en un sitio ventilado, identificado, protegido y se encuentran debidamente rotulados y organizados.",
  "Los pisos y paredes de las áreas (área de preparación, almacenamiento y comedor) se encuentran limpios sin acumulación de suciedad, condensación, formación de hongos y mohos?"
];

const aspectosAbastecimientoAgua = [
  "Se garantiza la limpieza y desinfección periódica del tanque y/o recipiente (s) de almacenamiento de agua.",
  "Existe un programa implementado de limpieza y desinfección de tanques y/o recipientes , con procedimientos escritos, se llevan registros de las actividades.",
  "El agua utilizada para las actividades de preparación y consumo de los alimentos, se potabiliza mediante algún método químico o físico."
];

const aspectosManejoResiduos = [
  "Se cuenta con recipientes suficientes, identificados, de material sanitario, con tapa y bolsa plástica, ubicados en un sitio exclusivo para la recolección temporal de residuos sólidos y se promueve el reciclaje.",
  "Los residuos sólidos se recolectan con la frecuencia necesaria para evitar acumulación y se disponen de manera que no representen riesgo de contaminación.",
  "Se cuenta con un sistema adecuado de disposición de aguas residuales y se evita el represamiento de aguas.",
  "Los residuos líquidos se disponen de manera que no generen focos de contaminación."
];

const aspectosControlPlagas = [
  "Se aplican medidas preventivas y de control para evitar el ingreso y permanencia de plagas.",
  "Se cuenta con un programa de control integrado de plagas."
];

const CondicionesSaneamientoForm: React.FC = () => {
  const [data, setData] = useState<CondicionesSaneamientoData>({
    items: [
      ...aspectosLimpiezaDesinfeccion.map((aspecto, index) => ({
        id: index + 54,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'limpieza'
      })),
      ...aspectosAbastecimientoAgua.map((aspecto, index) => ({
        id: index + 60,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'agua'
      })),
      ...aspectosManejoResiduos.map((aspecto, index) => ({
        id: index + 63,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'residuos'
      })),
      ...aspectosControlPlagas.map((aspecto, index) => ({
        id: index + 67,
        aspecto,
        puntaje: null,
        incumplimiento: '',
        categoria: 'plagas'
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

  // Cálculos generales
  const puntajeObtenido = data.items.reduce((sum, item) => {
    return sum + (typeof item.puntaje === 'number' ? item.puntaje : 0);
  }, 0);
  const itemsAplicables = data.items.filter(item => item.puntaje !== 'NA' && item.puntaje !== 'NO').length;
  const porcentaje = itemsAplicables > 0 ? Math.round((puntajeObtenido / itemsAplicables) * 100) : 0;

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
      alert('Evaluación de Condiciones de saneamiento guardada correctamente');
      console.log('Datos de saneamiento:', data);
    }
  };

  const getSectionIcon = (categoria: string) => {
    switch (categoria) {
      case 'limpieza': return <Sparkles className="w-5 h-5 text-cyan-600" />;
      case 'agua': return <Droplets className="w-5 h-5 text-blue-600" />;
      case 'residuos': return <Trash2 className="w-5 h-5 text-green-600" />;
      case 'plagas': return <Bug className="w-5 h-5 text-orange-600" />;
      default: return null;
    }
  };

  const getSectionTitle = (categoria: string) => {
    switch (categoria) {
      case 'limpieza': return 'Limpieza y desinfección';
      case 'agua': return 'Abastecimiento de agua';
      case 'residuos': return 'Manejo y disposición de residuos sólidos y líquidos';
      case 'plagas': return 'Control de plagas (Artrópodos, roedores, aves)';
      default: return '';
    }
  };

  const getSectionColor = (categoria: string) => {
    switch (categoria) {
      case 'limpieza': return 'bg-cyan-100 text-cyan-800';
      case 'agua': return 'bg-blue-100 text-blue-800';
      case 'residuos': return 'bg-green-100 text-green-800';
      case 'plagas': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Tarjetas de resumen unificadas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Puntaje Esperado</h3>
            <div className="text-4xl font-bold text-blue-600">{itemsAplicables}</div>
            <p className="text-sm text-blue-600 mt-1">Total de items</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Puntaje Obtenido</h3>
            <div className="text-4xl font-bold text-green-600">{puntajeObtenido}</div>
            <p className="text-sm text-green-600 mt-1">Items cumplidos</p>
          </div>
        </div>

        <div className={`bg-gradient-to-br p-6 rounded-xl border ${
          porcentaje >= 80 
            ? 'from-emerald-50 to-emerald-100 border-emerald-200' 
            : porcentaje >= 60 
              ? 'from-yellow-50 to-yellow-100 border-yellow-200'
              : 'from-red-50 to-red-100 border-red-200'
        }`}>
          <div className="text-center">
            <h3 className={`text-lg font-semibold mb-2 ${
              porcentaje >= 80 ? 'text-emerald-800' : porcentaje >= 60 ? 'text-yellow-800' : 'text-red-800'
            }`}>
              Porcentaje
            </h3>
            <div className={`text-4xl font-bold ${
              porcentaje >= 80 ? 'text-emerald-600' : porcentaje >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {porcentaje}%
            </div>
            <p className={`text-sm mt-1 ${
              porcentaje >= 80 ? 'text-emerald-600' : porcentaje >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              Cumplimiento
            </p>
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
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-4">
          <h3 className="text-xl font-semibold text-white">Condiciones de Saneamiento</h3>
          <p className="text-indigo-100 text-sm mt-1">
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
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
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
                      {operadorSeleccionado}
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
                        ? 'bg-indigo-600 text-white'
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
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Guardar Evaluación de Condiciones de Saneamiento
        </button>
      </div>
    </div>
  );
};

export default CondicionesSaneamientoForm;