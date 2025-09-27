import React, { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';
import SearchableSelect from './form/SearchableSelect';
import DatePicker from './form/DatePicker';
import TimePicker from './form/TimePicker';
import NumberInput from './form/NumberInput';
import { mockData } from '../data/mockData';
import { FormData, Operator, City, Institution } from '../types/formTypes';

const PreliminaryInformationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    operador: '',
    etc: 'La Guajira',
    ciudadMunicipio: '',
    institucionEducativa: '',
    direccion: '',
    fechaVisita: new Date().toISOString().split('T')[0],
    horaInicio: '',
    horaTerminacion: '',
    fechaUltimaVisita: new Date().toISOString().split('T')[0],
    reportaCasosAtencion: '',
    numeroTitulares: {
      pae: 0,
      migrantes: 0,
      totalCupos: 0
    },
    modalidadEncontrada: '',
    tipoComplemento: '',
    numeroRaciones: '',
    lineamientoMEN: 0,
    manipuladorasEnSitio: 0,
    bioseguridad: {
      cofia: false,
      tapabocas: false,
      otro: false,
      otroTexto: ''
    }
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [filteredCities, setFilteredCities] = useState<City[]>([]);
  const [filteredInstitutions, setFilteredInstitutions] = useState<Institution[]>([]);

  const racionesOptions = [
    { value: '1-75', label: 'De 1 a 75 raciones', lineamiento: 1 },
    { value: '76-150', label: 'De 76 a 150 raciones', lineamiento: 2 },
    { value: '151-300', label: 'De 151 a 300 raciones', lineamiento: 3 },
    { value: '301-500', label: 'De 301 a 500 raciones', lineamiento: 4 },
    { value: '501-750', label: 'De 501 a 750 raciones', lineamiento: 5 },
    { value: '751-1000', label: 'De 751 a 1000 raciones', lineamiento: 6 },
    { value: '1001-1500', label: 'De 1001 a 1500 raciones', lineamiento: 7 }
  ];

  useEffect(() => {
    const { pae, migrantes } = formData.numeroTitulares;
    setFormData(prev => ({
      ...prev,
      numeroTitulares: {
        ...prev.numeroTitulares,
        totalCupos: pae + migrantes
      }
    }));
  }, [formData.numeroTitulares.pae, formData.numeroTitulares.migrantes]);

  useEffect(() => {
    if (formData.operador) {
      const operator = mockData.operators.find(op => op.id === formData.operador);
      setFilteredCities(operator?.cities || []);
      setFormData(prev => ({ ...prev, ciudadMunicipio: '', institucionEducativa: '', direccion: '' }));
    }
  }, [formData.operador]);

  useEffect(() => {
    if (formData.ciudadMunicipio) {
      const city = filteredCities.find(city => city.id === formData.ciudadMunicipio);
      setFilteredInstitutions(city?.institutions || []);
      setFormData(prev => ({ ...prev, institucionEducativa: '', direccion: '' }));
    }
  }, [formData.ciudadMunicipio, filteredCities]);

  useEffect(() => {
    if (formData.institucionEducativa) {
      const institution = filteredInstitutions.find(inst => inst.id === formData.institucionEducativa);
      setFormData(prev => ({ ...prev, direccion: institution?.address || '' }));
    }
  }, [formData.institucionEducativa, filteredInstitutions]);

  useEffect(() => {
    if (formData.numeroRaciones) {
      const selectedOption = racionesOptions.find(option => option.value === formData.numeroRaciones);
      setFormData(prev => ({
        ...prev,
        lineamientoMEN: selectedOption?.lineamiento || 0
      }));
    }
  }, [formData.numeroRaciones]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    // Validaciones
    if (!formData.operador) newErrors.operador = 'Campo obligatorio';
    if (!formData.ciudadMunicipio) newErrors.ciudadMunicipio = 'Campo obligatorio';
    if (!formData.institucionEducativa) newErrors.institucionEducativa = 'Campo obligatorio';
    if (!formData.fechaVisita) newErrors.fechaVisita = 'Campo obligatorio';
    if (!formData.horaInicio) newErrors.horaInicio = 'Campo obligatorio';
    if (!formData.horaTerminacion) newErrors.horaTerminacion = 'Campo obligatorio';
    if (!formData.reportaCasosAtencion) newErrors.reportaCasosAtencion = 'Campo obligatorio';
    if (!formData.modalidadEncontrada) newErrors.modalidadEncontrada = 'Campo obligatorio';
    if (!formData.tipoComplemento) newErrors.tipoComplemento = 'Campo obligatorio';
    if (!formData.numeroRaciones) newErrors.numeroRaciones = 'Campo obligatorio';
    if (formData.manipuladorasEnSitio <= 0) newErrors.manipuladorasEnSitio = 'Debe ser mayor a 0';

    // Validación de bioseguridad
    const { cofia, tapabocas, otro, otroTexto } = formData.bioseguridad;
    if (!cofia && !tapabocas && !otro) {
      newErrors.bioseguridad = 'Debe seleccionar al menos un elemento de bioseguridad';
    }
    if (otro && !otroTexto.trim()) {
      newErrors.bioseguridadOtro = 'Debe especificar qué otro elemento de bioseguridad';
    }

    // Validación de horarios
    if (formData.horaInicio && formData.horaTerminacion) {
      const startTime = new Date(`2000-01-01 ${formData.horaInicio}`);
      const endTime = new Date(`2000-01-01 ${formData.horaTerminacion}`);
      if (endTime <= startTime) {
        newErrors.horaTerminacion = 'La hora de terminación debe ser posterior a la hora de inicio';
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Guardar operador seleccionado para otros módulos
      const selectedOperator = mockData.operators.find(op => op.id === formData.operador);
      if (selectedOperator) {
        localStorage.setItem('operadorSeleccionado', selectedOperator.name);
      }
      
      alert('Formulario enviado correctamente');
      console.log('Datos del formulario:', formData);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const updateNumberField = (field: keyof typeof formData.numeroTitulares, value: number) => {
    setFormData(prev => ({
      ...prev,
      numeroTitulares: {
        ...prev.numeroTitulares,
        [field]: value
      }
    }));
  };

  const updateBioseguridadField = (field: keyof typeof formData.bioseguridad, value: boolean | string) => {
    setFormData(prev => ({
      ...prev,
      bioseguridad: {
        ...prev.bioseguridad,
        [field]: value
      }
    }));
    if (errors.bioseguridad) {
      setErrors(prev => ({ ...prev, bioseguridad: '' }));
    }
    if (field === 'otroTexto' && errors.bioseguridadOtro) {
      setErrors(prev => ({ ...prev, bioseguridadOtro: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SearchableSelect
          label="Operador"
          value={formData.operador}
          onChange={(value) => updateFormData('operador', value)}
          options={mockData.operators.map(op => ({ value: op.id, label: op.name }))}
          placeholder="Seleccione o busque un operador..."
          error={errors.operador}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ETC <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.etc}
            readOnly
            className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
          />
        </div>

        <SearchableSelect
          label="Ciudad/Municipio"
          value={formData.ciudadMunicipio}
          onChange={(value) => updateFormData('ciudadMunicipio', value)}
          options={filteredCities.map(city => ({ value: city.id, label: city.name }))}
          placeholder="Seleccione o busque una ciudad..."
          error={errors.ciudadMunicipio}
          required
          disabled={!formData.operador}
        />

        <SearchableSelect
          label="Institución Educativa"
          value={formData.institucionEducativa}
          onChange={(value) => updateFormData('institucionEducativa', value)}
          options={filteredInstitutions.map(inst => ({ value: inst.id, label: inst.name }))}
          placeholder="Seleccione o busque una institución..."
          error={errors.institucionEducativa}
          required
          disabled={!formData.ciudadMunicipio}
        />

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dirección <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.direccion}
            readOnly
            className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
            placeholder="La dirección se completará automáticamente"
          />
        </div>

        <DatePicker
          label="Fecha de visita"
          value={formData.fechaVisita}
          onChange={(value) => updateFormData('fechaVisita', value)}
          error={errors.fechaVisita}
          required
        />

        <DatePicker
          label="Fecha de última visita de monitor de campo"
          value={formData.fechaUltimaVisita}
          onChange={(value) => updateFormData('fechaUltimaVisita', value)}
          required
        />

        <TimePicker
          label="Hora de inicio"
          value={formData.horaInicio}
          onChange={(value) => updateFormData('horaInicio', value)}
          error={errors.horaInicio}
          required
        />

        <TimePicker
          label="Hora de terminación"
          value={formData.horaTerminacion}
          onChange={(value) => updateFormData('horaTerminacion', value)}
          error={errors.horaTerminacion}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Reporta casos de atención prioritaria <span className="text-red-500">*</span>
        </label>
        <div className="flex space-x-4">
          {['Si', 'No'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="reportaCasosAtencion"
                value={option}
                checked={formData.reportaCasosAtencion === option}
                onChange={(e) => updateFormData('reportaCasosAtencion', e.target.value)}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.reportaCasosAtencion && (
          <p className="mt-1 text-sm text-red-600">{errors.reportaCasosAtencion}</p>
        )}
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-800 mb-4">
          Número de titulares de derechos atendidos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <NumberInput
            label="PAE"
            value={formData.numeroTitulares.pae}
            onChange={(value) => updateNumberField('pae', value)}
          />
          <NumberInput
            label="MIGRANTES"
            value={formData.numeroTitulares.migrantes}
            onChange={(value) => updateNumberField('migrantes', value)}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              TOTAL DE CUPOS
            </label>
            <input
              type="number"
              value={formData.numeroTitulares.totalCupos}
              readOnly
              className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed font-semibold"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modalidad encontrada al momento de la visita <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.modalidadEncontrada}
              onChange={(e) => updateFormData('modalidadEncontrada', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccione una modalidad...</option>
              <option value="preparada-en-sitio">Preparada en sitio</option>
              <option value="industrializada">Industrializada</option>
            </select>
            {errors.modalidadEncontrada && (
              <p className="mt-1 text-sm text-red-600">{errors.modalidadEncontrada}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de complemento encontrado al momento de la visita <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.tipoComplemento}
              onChange={(e) => updateFormData('tipoComplemento', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccione un tipo...</option>
              <option value="am">AM</option>
              <option value="pm">PM</option>
              <option value="almuerzo">Almuerzo</option>
            </select>
            {errors.tipoComplemento && (
              <p className="mt-1 text-sm text-red-600">{errors.tipoComplemento}</p>
            )}
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">
              Bioseguridad empleada <span className="text-red-500">*</span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="cofia"
                  checked={formData.bioseguridad.cofia}
                  onChange={(e) => updateBioseguridadField('cofia', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="cofia" className="ml-2 text-sm text-gray-700">
                  Cofia
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="tapabocas"
                  checked={formData.bioseguridad.tapabocas}
                  onChange={(e) => updateBioseguridadField('tapabocas', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="tapabocas" className="ml-2 text-sm text-gray-700">
                  Tapabocas
                </label>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="otro"
                    checked={formData.bioseguridad.otro}
                    onChange={(e) => updateBioseguridadField('otro', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="otro" className="ml-2 text-sm text-gray-700">
                    Otro
                  </label>
                </div>
                
                {formData.bioseguridad.otro && (
                  <input
                    type="text"
                    value={formData.bioseguridad.otroTexto}
                    onChange={(e) => updateBioseguridadField('otroTexto', e.target.value)}
                    placeholder="Especifique qué otro elemento..."
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ml-6 ${
                      errors.bioseguridadOtro ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                )}
              </div>
            </div>
            {errors.bioseguridad && (
              <p className="mt-1 text-sm text-red-600">{errors.bioseguridad}</p>
            )}
            {errors.bioseguridadOtro && (
              <p className="mt-1 text-sm text-red-600">{errors.bioseguridadOtro}</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Total manipuladoras
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de raciones <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.numeroRaciones}
                onChange={(e) => updateFormData('numeroRaciones', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccione un rango...</option>
                {racionesOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.numeroRaciones && (
                <p className="mt-1 text-sm text-red-600">{errors.numeroRaciones}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lineamiento MEN
              </label>
              <input
                type="number"
                value={formData.lineamientoMEN}
                readOnly
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed font-semibold text-center text-2xl"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Manipuladoras en Sitio <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.manipuladorasEnSitio}
                onChange={(e) => updateFormData('manipuladorasEnSitio', parseInt(e.target.value) || 0)}
                min="1"
                max="99"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl font-bold"
                placeholder="0"
              />
              {errors.manipuladorasEnSitio && (
                <p className="mt-1 text-sm text-red-600">{errors.manipuladorasEnSitio}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-6 border-t border-gray-200">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Guardar Información Preliminar
        </button>
      </div>
    </form>
  );
};

export default PreliminaryInformationForm;