import { Convocatoria } from './types';

export const MOCK_CONVOCATORIAS: Convocatoria[] = [
  {
    id: '1',
    title: 'Desarrollador Senior Frontend React',
    organization: 'TechFlow Solutions',
    description: 'Buscamos un ingeniero apasionado por React y la experiencia de usuario para liderar nuestro equipo de interfaz. Trabajarás en proyectos de alto impacto utilizando las últimas tecnologías.',
    requirements: [
      '5+ años de experiencia en desarrollo web.',
      'Dominio de React, TypeScript y Tailwind CSS.',
      'Experiencia con APIs REST y GraphQL.',
      'Capacidad de liderazgo y mentoría.'
    ],
    deadline: '2023-12-31',
    status: 'open',
    salary: '$60,000 - $80,000 USD',
    location: 'Remoto',
    tags: ['Tech', 'Frontend', 'Senior']
  },
  {
    id: '2',
    title: 'Analista de Datos Jr.',
    organization: 'Finanzas Globales S.A.',
    description: 'Únete a nuestro equipo de análisis financiero. Buscamos a alguien con habilidades analíticas fuertes y conocimiento de SQL y Python para ayudar a modelar riesgos financieros.',
    requirements: [
      'Licenciatura en Matemáticas, Estadística o afines.',
      'Conocimiento de SQL intermedio.',
      'Nivel de inglés B2 o superior.',
      'Proactividad y atención al detalle.'
    ],
    deadline: '2023-11-15',
    status: 'reviewing',
    salary: '$30,000 - $45,000 USD',
    location: 'Ciudad de México, Híbrido',
    tags: ['Finanzas', 'Data', 'Junior']
  },
  {
    id: '3',
    title: 'Gerente de Proyectos de Innovación',
    organization: 'Innovatech Latam',
    description: 'Lidera la transformación digital de nuestros clientes. Buscamos un PM con certificación PMP y experiencia en metodologías ágiles (Scrum, Kanban).',
    requirements: [
      'Certificación PMP o similar.',
      '3+ años gestionando equipos ágiles.',
      'Excelente comunicación verbal y escrita.',
      'Disponibilidad para viajar.'
    ],
    deadline: '2024-01-20',
    status: 'open',
    salary: 'Competitivo',
    location: 'Bogotá, Colombia',
    tags: ['Management', 'Agile', 'Innovation']
  },
  {
    id: '4',
    title: 'Diseñador UI/UX',
    organization: 'Creative Studio X',
    description: 'Estamos buscando un diseñador creativo que pueda traducir conceptos complejos en interfaces intuitivas y hermosas. Debes tener un portafolio sólido.',
    requirements: [
      'Portafolio demostrable en Behance o Dribbble.',
      'Dominio de Figma y Adobe Creative Suite.',
      'Entendimiento de principios de accesibilidad web.',
      'Experiencia en diseño de sistemas.'
    ],
    deadline: '2023-12-01',
    status: 'open',
    salary: '$40,000 - $55,000 USD',
    location: 'Buenos Aires, Argentina',
    tags: ['Design', 'UI/UX', 'Creative']
  },
    {
    id: '5',
    title: 'Especialista en Ciberseguridad',
    organization: 'SecureNet',
    description: 'Protege nuestra infraestructura crítica. Buscamos expertos en pentesting, seguridad de redes y cumplimiento normativo.',
    requirements: [
      'Certificaciones CISSP o CEH preferidas.',
      'Experiencia con firewalls y SIEM.',
      'Conocimiento de normas ISO 27001.',
      'Capacidad de respuesta ante incidentes 24/7.'
    ],
    deadline: '2023-11-30',
    status: 'closed',
    salary: '$70,000+ USD',
    location: 'Madrid, España',
    tags: ['Security', 'IT', 'Infrastructure']
  }
];