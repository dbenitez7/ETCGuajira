import { Operator } from '../types/formTypes';

export const mockData: { operators: Operator[] } = {
  operators: [
    {
      id: 'op1',
      name: 'Fundación Nutricional del Caribe',
      cities: [
        {
          id: 'c1',
          name: 'Riohacha',
          institutions: [
            {
              id: 'i1',
              name: 'IE José Antonio Galán',
              address: 'Calle 12 #15-30, Riohacha'
            },
            {
              id: 'i2',
              name: 'IE Nicolás Ramírez',
              address: 'Carrera 7 #8-25, Riohacha'
            },
            {
              id: 'i3',
              name: 'IE La Esperanza',
              address: 'Barrio La Esperanza, Riohacha'
            }
          ]
        },
        {
          id: 'c2',
          name: 'Maicao',
          institutions: [
            {
              id: 'i4',
              name: 'IE Simón Bolívar',
              address: 'Centro, Maicao'
            },
            {
              id: 'i5',
              name: 'IE San José',
              address: 'Barrio San José, Maicao'
            }
          ]
        }
      ]
    },
    {
      id: 'op2',
      name: 'Corporación Alimentaria Wayuu',
      cities: [
        {
          id: 'c3',
          name: 'Uribia',
          institutions: [
            {
              id: 'i6',
              name: 'IE Internado Indígena',
              address: 'Resguardo Indígena, Uribia'
            },
            {
              id: 'i7',
              name: 'IE Kamusuchiwo',
              address: 'Comunidad Kamusuchiwo, Uribia'
            }
          ]
        },
        {
          id: 'c4',
          name: 'Manaure',
          institutions: [
            {
              id: 'i8',
              name: 'IE Salinas de Manaure',
              address: 'Zona Salinera, Manaure'
            }
          ]
        }
      ]
    },
    {
      id: 'op3',
      name: 'Empresa de Servicios Alimentarios del Norte',
      cities: [
        {
          id: 'c5',
          name: 'Valledupar',
          institutions: [
            {
              id: 'i9',
              name: 'IE Alfonso López Pumarejo',
              address: 'Avenida Simón Bolívar #25-40, Valledupar'
            },
            {
              id: 'i10',
              name: 'IE Loperena',
              address: 'Centro Histórico, Valledupar'
            }
          ]
        },
        {
          id: 'c6',
          name: 'Dibulla',
          institutions: [
            {
              id: 'i11',
              name: 'IE Rural de Dibulla',
              address: 'Zona Rural, Dibulla'
            }
          ]
        }
      ]
    },
    {
      id: 'op4',
      name: 'Fundación Alimentaria Regional',
      cities: [
        {
          id: 'c7',
          name: 'San Juan del Cesar',
          institutions: [
            {
              id: 'i12',
              name: 'IE San Juan Bautista',
              address: 'Centro, San Juan del Cesar'
            }
          ]
        },
        {
          id: 'c8',
          name: 'Villanueva',
          institutions: [
            {
              id: 'i13',
              name: 'IE Villa Nueva',
              address: 'Calle Principal, Villanueva'
            }
          ]
        }
      ]
    }
  ]
};