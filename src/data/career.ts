export interface Role {
  period: string;
  title: string;
  org: string;
  place?: string;
  current?: boolean;
}

export const experience: Role[] = [
  {
    period: '2020 — hoy',
    title: 'Psicoterapeuta',
    org: 'Consulta independiente',
    current: true,
  },
  {
    period: '2025 — 2026',
    title: 'Orientadora escolar',
    org: 'Colegio Seminario de Duitama',
    place: 'Duitama, Boyacá',
    current: false,
  },
  { period: '2024', title: 'Psicoterapeuta', org: 'Corporación MenteSana' },
  { period: '2021 — 2023', title: 'Gestora social', org: 'Señales Ltda', place: 'Bogotá' },
  { period: '2020 — 2021', title: 'Gestora social', org: 'Fundación FEI', place: 'Neiva, Huila' },
  { period: '2020', title: 'Psicóloga', org: 'IKOW Asesores Online', place: 'Neiva, Huila' },
  {
    period: '2019',
    title: 'Psicóloga PIC',
    org: 'Hospital Regional del Líbano',
    place: 'Líbano, Tolima',
  },
  {
    period: '2017 — 2019',
    title: 'Psicóloga',
    org: 'Colegio Sagrados Corazones Genios 3000',
    place: 'Duitama, Boyacá',
  },
];

export interface Degree {
  title: string;
  school: string;
  year?: string;
}

export const education: Degree[] = [
  { title: 'Maestría en Neuropsicología', school: 'Universidad Internacional de La Rioja (UNIR)' },
  {
    title: 'Maestría en Trabajo Social',
    school: 'Universidad Nacional de Colombia',
    year: '2021 — 2024',
  },
  { title: 'Diplomado en Neuropsicología', school: 'Neuroclass', year: '2024' },
  {
    title: 'Diplomado en Primeros Auxilios Psicológicos',
    school: 'Universitat Autònoma de Barcelona',
    year: '2024',
  },
  { title: 'Diplomado en Inteligencia Emocional', school: 'Edutin Academy', year: '2024' },
  { title: 'Mindfulness', school: 'Edutin Academy', year: '2024' },
  { title: 'Diplomado en Técnicas Terapéuticas', school: 'UdeCataluña', year: '2022 — 2023' },
  { title: 'Psicología', school: 'Universidad Surcolombiana', year: '2012 — 2017' },
];
