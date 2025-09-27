import React, { useState } from 'react';
import TabNavigation from '../components/TabNavigation';
import PreliminaryInformationForm from '../components/PreliminaryInformationForm';
import ParticipacionControlSocialEscolarForm from '../components/ParticipacionControlSocialEscolarForm';
import InstalacionesFisicasForm from '../components/InstalacionesFisicasForm';
import AlmacenamientoForm from '../components/AlmacenamientoForm';
import PreparacionForm from '../components/PreparacionForm';
import CumplimientoMenusForm from '../components/CumplimientoMenusForm';
import PersonalManipuladorForm from '../components/PersonalManipuladorForm';
import CondicionesSaneamientoForm from '../components/CondicionesSaneamientoForm';
import EquiposUtensiliosForm from '../components/EquiposUtensiliosForm';
import SaludOcupacionalControlSocialForm from '../components/SaludOcupacionalControlSocialForm';

const MonitoringModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState('informacion-preliminar');

  const tabs = [
    {
      id: 'informacion-preliminar',
      label: 'Información Preliminar',
      component: <PreliminaryInformationForm />
    },
    {
      id: 'instalaciones-fisicas',
      label: 'Instalaciones físicas y sanitarias',
      component: <InstalacionesFisicasForm />
    },
    {
      id: 'almacenamiento',
      label: 'Condiciones de Almacenamiento materias primas e insumos',
      component: <AlmacenamientoForm />
    },
    {
      id: 'preparacion',
      label: 'Condiciones de preparación y servido',
      component: <PreparacionForm />
    },
    {
      id: 'cumplimiento-menus',
      label: 'Cumplimiento de menús-gramajes',
      component: <CumplimientoMenusForm />
    },
    {
      id: 'personal-manipulador',
      label: 'Personal manipulador de alimentos',
      component: <PersonalManipuladorForm />
    },
    {
      id: 'condiciones-saneamiento',
      label: 'Condiciones de saneamiento',
      component: <CondicionesSaneamientoForm />
    },
    {
      id: 'equipos-utensilios',
      label: 'Equipos y utensilios',
      component: <EquiposUtensiliosForm />
    },
    {
      id: 'salud-ocupacional-control-social',
      label: 'Salud ocupacional y control social',
      component: <SaludOcupacionalControlSocialForm />
    },
    {
      id: 'participacion-control-social-escolar',
      label: 'Participación ciudadana y Control Social Escolar',
      component: <ParticipacionControlSocialEscolarForm />
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-blue-700 text-white p-6">
        <h2 className="text-2xl font-bold">SEDES EDUCATIVAS</h2>
        <p className="text-blue-100 mt-2">Sistema de verificación y control de calidad</p>
      </div>
      
      <TabNavigation 
        tabs={tabs} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      
      <div className="p-6">
        {tabs.find(tab => tab.id === activeTab)?.component}
      </div>
    </div>
  );
};

export default MonitoringModule;