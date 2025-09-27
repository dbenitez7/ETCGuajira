export interface Operator {
  id: string;
  name: string;
  cities: City[];
}

export interface City {
  id: string;
  name: string;
  institutions: Institution[];
}

export interface Institution {
  id: string;
  name: string;
  address: string;
}

export interface FormData {
  operador: string;
  etc: string;
  ciudadMunicipio: string;
  institucionEducativa: string;
  direccion: string;
  fechaVisita: string;
  horaInicio: string;
  horaTerminacion: string;
  fechaUltimaVisita: string;
  reportaCasosAtencion: string;
  numeroTitulares: {
    pae: number;
    migrantes: number;
    totalCupos: number;
  };
  modalidadEncontrada: string;
  tipoComplemento: string;
  numeroRaciones: string;
  lineamientoMEN: number;
  manipuladorasEnSitio: number;
  bioseguridad: {
    cofia: boolean;
    tapabocas: boolean;
    otro: boolean;
    otroTexto: string;
  };
}

export interface InstalacionItem {
  id: number;
  aspecto: string;
  puntaje: number | 'NA' | 'NO' | null;
  incumplimiento: string;
}

export interface InstalacionesData {
  items: InstalacionItem[];
}

export interface AlmacenamientoData {
  items: InstalacionItem[];
}

export interface PreparacionData {
  items: InstalacionItem[];
}
export interface CumplimientoMenusData {
  items: InstalacionItem[];
}

export interface PersonalManipuladorData {
  items: InstalacionItem[];
}

export interface CondicionesSaneamientoData {
  items: InstalacionItem[];
}

export interface EquiposUtensiliosData {
  items: InstalacionItem[];
}

export interface SaludOcupacionalControlSocialData {
  items: InstalacionItem[];
}