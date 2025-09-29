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
    <div className="bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen py-8">
      <div className="max-w-5xl mx-auto">
        <header className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-xl shadow-lg p-8 mb-8 flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide mb-2">SEDES EDUCATIVAS</h1>
          <p className="text-blue-100 text-lg">Sistema de verificación y control de calidad</p>
        </header>
        <TabNavigation 
          tabs={tabs} 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
        <section className="bg-white rounded-xl shadow-lg p-8 mt-2 mb-8">
          {tabs.find(tab => tab.id === activeTab)?.component}
        </section>
      </div>
    </div>
  );
};

export default MonitoringModule;