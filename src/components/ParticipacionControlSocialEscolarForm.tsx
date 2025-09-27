  // Función para guardar los datos (dentro del componente para acceso a estado)
  const handleGuardar = () => {
    const datos = [...participacionCiudadanaItems, ...otrosMecanismosItems].map(item => ({
      id: item.id,
      seccion: item.seccion,
      responsable: item.responsable,
      aspecto: item.text,
      puntaje: puntajes[item.id] ?? null,
      comentario: comentarios[item.id] ?? ''
    }));
    alert('Datos guardados correctamente');
    console.log('Datos de Participación ciudadana y Control Social Escolar:', datos);
    // Aquí puedes agregar lógica para enviar los datos a una API o guardarlos en localStorage
  };
import React, { useState, useEffect } from 'react';

const participacionCiudadanaItems = [
  {
    id: 85,
    text: 'El Establecimiento Educativo tiene conformado el Comité de Alimentación Escolar y se cuenta con acta o copia del acta en el comedor escolar',
    seccion: 'Participación ciudadana',
    responsable: 'Comité de Alimentación Escolar',
  },
  {
    id: 86,
    text: 'El comité de alimentación escolar realiza reuniones de seguimiento mínimo con la frecuencia establecida en el Lineamiento Técnico',
    seccion: 'Participación ciudadana',
    responsable: 'Comité de Alimentación Escolar',
  },
  {
    id: 87,
    text: 'En las reuniones de Comité de Alimentación Escolar se realiza apertura de los buzones de sugencias, se consolidan, tramitan y gestionan las respuestas requeridas.',
    seccion: 'Participación ciudadana',
    responsable: 'Comité de Alimentación Escolar',
  },
  {
    id: 88,
    text: 'Existen actas del seguimiento del Comité de Alimentación Escolar  de acuerdo a la frecuencia establecida por el Lineamiento y en las cuales se reflejen mínimo los siguientes aspectos  1. Temas tratados  2. Compromisos adquiridos',
    seccion: 'Participación ciudadana',
    responsable: 'Comité de Alimentación Escolar',
  },
  {
    id: 89,
    text: 'Las Actas resultantes de las reuniones del Comité de Alimentación Escolar son remitidas a la Secretaria de Educación de la Entidad Territorial Certificada',
    seccion: 'Participación ciudadana',
    responsable: 'Comité de Alimentación Escolar',
  },
];

const otrosMecanismosItems = [
  {
    id: 90,
    text: 'Indague entre la comunidad estudiantil la aceptacion de las preparaciones ofrecidos en el ciclo de menus',
    seccion: 'Otros mecanismos',
    responsable: 'Comunidad estudiantil',
  },
  {
    id: 91,
    text: 'El establecimiento Educativo ha adoptado algún mecanismo de control social diferente a los mencionados anteriormente.',
    seccion: 'Otros mecanismos',
    responsable: 'Establecimiento Educativo',
  },
  {
    id: 92,
    text: 'El mecanismo de control social adoptado  permite mejorar las condiciones de operación del Programa de Alimentación Escolar en el Establecimiento Educativo',
    seccion: 'Otros mecanismos',
    responsable: 'Establecimiento Educativo',
  },
];


  // Puntaje en cuadrícula 2x2, estilos igual que SaludOcupacionalControlSocialForm
  const puntajeOptions = [
    { value: 1, label: '1', color: 'bg-green-500 text-white', hover: 'hover:bg-green-100 hover:text-green-600', textSize: 'text-2xl' },
    { value: 0, label: '0', color: 'bg-red-500 text-white', hover: 'hover:bg-red-100 hover:text-red-600', textSize: 'text-2xl' },
    { value: 'NA', label: 'NA', color: 'bg-gray-500 text-white', hover: 'hover:bg-gray-200 hover:text-gray-600', textSize: 'text-sm' },
    { value: 'NO', label: 'NO', color: 'bg-yellow-500 text-white', hover: 'hover:bg-yellow-100 hover:text-yellow-600', textSize: 'text-sm' },
  ];


const ParticipacionControlSocialEscolarForm: React.FC = () => {
  const [puntajes, setPuntajes] = useState<{ [key: number]: any }>({});
  const [comentarios, setComentarios] = useState<{ [key: number]: string }>({});

  // Funciones para puntaje y comentarios
  const setPuntaje = (id: number, value: any) => {
    setPuntajes(prev => ({ ...prev, [id]: value }));
  };
  const setComentario = (id: number, value: string) => {
    setComentarios(prev => ({ ...prev, [id]: value }));
  };

  // Actualiza comentario automáticamente si NA o NO
  useEffect(() => {
    Object.entries(puntajes).forEach(([id, val]) => {
      const numId = Number(id);
      if (val === 'NA' && comentarios[numId] !== 'No aplica') {
        setComentarios(prev => ({ ...prev, [numId]: 'No aplica' }));
      } else if (val === 'NO' && comentarios[numId] !== 'No observado') {
        setComentarios(prev => ({ ...prev, [numId]: 'No observado' }));
      } else if ((val !== 'NA' && val !== 'NO') && (comentarios[numId] === 'No aplica' || comentarios[numId] === 'No observado')) {
        setComentarios(prev => ({ ...prev, [numId]: '' }));
      }
    });
  }, [puntajes]);

  // Cálculos para cada área
  const calcResumen = (items: any[]) => {
    const aplicables = items.filter(item => puntajes[item.id] !== 'NA' && puntajes[item.id] !== 'NO');
    const puntajeEsperado = aplicables.length;
    const puntajeObtenido = aplicables.reduce((sum, item) => sum + (puntajes[item.id] === 1 ? 1 : 0), 0);
    const porcentaje = puntajeEsperado > 0 ? Math.round((puntajeObtenido / puntajeEsperado) * 100) : 0;
    return { puntajeEsperado, puntajeObtenido, porcentaje };
  };

  const resumenPC = calcResumen(participacionCiudadanaItems);
  const resumenOM = calcResumen(otrosMecanismosItems);

  // Render tabla por área
  const renderTable = (items: any[], color: string) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
      <div className={`bg-gradient-to-r ${color} px-6 py-4`}>
        <h3 className="text-lg font-semibold text-white">{items[0].seccion}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Item</th>
              <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Sección</th>
              <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Responsable</th>
              <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Aspecto a evaluar</th>
              <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700 border-b border-gray-200">Puntaje</th>
              <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Comentarios</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150" style={{height: '100px'}}>
                <td className="px-4 py-4 text-center align-middle">
                  <span className="inline-flex items-center justify-center w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">{item.id}</span>
                </td>
                <td className="px-4 py-4 align-middle">
                  <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{item.seccion}</span>
                </td>
                <td className="px-4 py-4 align-middle">
                  <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">{item.responsable}</span>
                </td>
                <td className="px-4 py-4 align-middle max-w-md">
                  <p className="text-sm text-gray-800 leading-relaxed">{item.text}</p>
                </td>
                <td className="px-4 py-4 text-center align-middle">
                  <div className="grid grid-cols-2 gap-2 max-w-32 mx-auto">
                    {puntajeOptions.map(opt => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setPuntaje(item.id, opt.value)}
                        className={`w-12 h-12 rounded-lg font-bold transition-all duration-200 border focus:outline-none cursor-pointer ${opt.textSize} ${puntajes[item.id] === opt.value ? opt.color + ' shadow-lg transform scale-105 ring-2 ring-blue-400' : 'bg-gray-100 text-gray-400 border-gray-200 ' + opt.hover}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4 align-middle">
                  <textarea
                    value={comentarios[item.id] ?? ''}
                    onChange={e => setComentario(item.id, e.target.value)}
                    disabled={puntajes[item.id] !== 0}
                    placeholder={puntajes[item.id] === 0 ? "Describa el incumplimiento..." : puntajes[item.id] === 'NA' ? "No aplica" : puntajes[item.id] === 'NO' ? "No observado" : "No aplica cuando cumple"}
                    className={`w-full p-3 border rounded-lg resize-none transition-all duration-200 ${
                      puntajes[item.id] === 0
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
      {/* Botón de guardar */}
      <div className="flex justify-end pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={handleGuardar}
          className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Guardar Evaluación de Participación ciudadana y Control Social Escolar
        </button>
      </div>
    </div>
  );

  // Render cajas resumen
  const renderResumen = (resumen: any) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
      <div className={`bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200`}>
        <div className="text-center">
          <h4 className="text-xs font-semibold text-blue-800 mb-1">Puntaje Esperado</h4>
          <div className="text-xl font-bold text-blue-600">{resumen.puntajeEsperado}</div>
          <p className="text-xs text-blue-600">Items aplicables</p>
        </div>
      </div>
      <div className={`bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200`}>
        <div className="text-center">
          <h4 className="text-xs font-semibold text-green-800 mb-1">Puntaje Obtenido</h4>
          <div className="text-xl font-bold text-green-600">{resumen.puntajeObtenido}</div>
          <p className="text-xs text-green-600">Items cumplidos</p>
        </div>
      </div>
      <div className={`bg-gradient-to-br p-3 rounded-lg border ${
        resumen.porcentaje >= 80
          ? 'from-emerald-50 to-emerald-100 border-emerald-200'
          : resumen.porcentaje >= 60
            ? 'from-yellow-50 to-yellow-100 border-yellow-200'
            : 'from-red-50 to-red-100 border-red-200'
      }`}>
        <div className="text-center">
          <h4 className={`text-xs font-semibold mb-1 ${
            resumen.porcentaje >= 80 ? 'text-emerald-800' : resumen.porcentaje >= 60 ? 'text-yellow-800' : 'text-red-800'
          }`}>Porcentaje</h4>
          <div className={`text-xl font-bold ${
            resumen.porcentaje >= 80 ? 'text-emerald-600' : resumen.porcentaje >= 60 ? 'text-yellow-600' : 'text-red-600'
          }`}>{resumen.porcentaje}%</div>
          <p className={`text-xs ${
            resumen.porcentaje >= 80 ? 'text-emerald-600' : resumen.porcentaje >= 60 ? 'text-yellow-600' : 'text-red-600'
          }`}>Cumplimiento</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <h2 className="text-xl font-bold text-blue-700 mb-6">Participación ciudadana y Control Social Escolar</h2>
      <div>
        <h3 className="text-lg font-semibold text-blue-600 mb-2">Participación ciudadana</h3>
  {renderResumen(resumenPC)}
        {renderTable(participacionCiudadanaItems, 'from-blue-600 to-blue-400')}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-green-600 mb-2">OTROS MECANISMOS DE CONTROL SOCIAL EN EL ESTABLECIMIENTO EDUCATIVO</h3>
  {renderResumen(resumenOM)}
        {renderTable(otrosMecanismosItems, 'from-green-600 to-green-400')}
      </div>
    </div>
  );
};

export default ParticipacionControlSocialEscolarForm;
