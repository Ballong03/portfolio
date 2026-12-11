/**
 * Todo el contenido del portfolio.
 * Para actualizar la web (nuevo trabajo, proyecto o tecnología), edita solo este archivo.
 */

export interface Enlace {
  texto: string;
  url: string;
  externo: boolean;
}

export interface Tecnologia {
  nombre: string;
  abreviatura: string;
  fondo: string;
  color: string;
  borde?: string;
}

/** `texto` admite '\n' para el salto de línea. */
export interface Cifra {
  valor: string;
  texto: string;
}

export interface GrupoStack {
  titulo: string;
  elementos: string[];
}

export interface Proyecto {
  nombre: string;
  etiqueta: string;
  descripcion: string;
  destacado: boolean;
  enlaces: Enlace[];
  nota?: string;
  imagen?: { src: string; alt: string };
  /** Dibujo hecho con CSS cuando no hay captura que enseñar. */
  maqueta?: 'panel' | 'formulario';
}

export interface Hito {
  fecha: string;
  titulo: string;
  actual: boolean;
}

export interface Perfil {
  nombre: string;
  nombreCorto: string;
  puesto: string;
  ciudad: string;
  /** '\n' marca el salto de línea del titular. */
  titular: string;
  intro: string;
  email: string;
  github: string;
  linkedin: string | null;
  cv: string;
  tecnologias: Tecnologia[];
  cifras: Cifra[];
  stack: GrupoStack[];
  proyectos: Proyecto[];
  experiencia: Hito[];
  otraExperiencia: string;
  formacion: Hito[];
  busco: string;
}

const NOTA_EMPRESA = 'Proyecto de empresa, código privado';

export const PERFIL: Perfil = {
  nombre: 'Diego Ballonga Padilla',
  nombreCorto: 'Diego Ballonga',
  puesto: 'Desarrollador web full-stack',
  ciudad: 'Zaragoza',
  titular: 'Hola, soy Diego.\nConstruyo aplicaciones web',
  intro:
    'Empecé programando autómatas industriales y hoy desarrollo aplicaciones completas, de la base de datos a la interfaz, con Angular, Java y Spring Boot.',
  email: 'diegoballonga@gmail.com',
  github: 'https://github.com/Ballong03',
  linkedin: 'https://www.linkedin.com/in/diegoballonga/',
  cv: '/cv/Diego-Ballonga-Padilla-CV.pdf',

  tecnologias: [
    { nombre: 'Java', abreviatura: 'Java', fondo: '#2a1a0e', color: '#ff9a3c', borde: '#4a2c12' },
    { nombre: 'Spring Boot', abreviatura: 'Sprg', fondo: '#13261a', color: '#7ed957', borde: '#22432b' },
    { nombre: 'Angular', abreviatura: 'Ng', fondo: '#2b0f18', color: '#ff5a7a', borde: '#4d1a2a' },
    { nombre: 'TypeScript', abreviatura: 'TS', fondo: '#3178c6', color: '#ffffff' },
    { nombre: 'JavaScript', abreviatura: 'JS', fondo: '#f7df1e', color: '#1a1a1a' },
    { nombre: 'C#', abreviatura: 'C#', fondo: '#24112a', color: '#d48ee0', borde: '#45234f' },
    { nombre: 'SQL', abreviatura: 'SQL', fondo: '#0f2236', color: '#6fb6ff', borde: '#1d3b5c' },
    { nombre: 'CSS', abreviatura: 'CSS', fondo: '#2965f1', color: '#ffffff' },
  ],

  cifras: [
    { valor: '3', texto: 'prácticas en\nempresas' },
    { valor: '2', texto: 'grados\nsuperiores' },
    { valor: '1', texto: 'app propia\nen producción' },
    { valor: '6', texto: 'años formándome\nen tecnología' },
  ],

  stack: [
    { titulo: 'Front-end', elementos: ['Angular', 'TypeScript', 'JavaScript', 'CSS y Bootstrap'] },
    { titulo: 'Back-end', elementos: ['Java y Spring Boot', 'C#', 'Node y Express', 'JavaServer Faces'] },
    {
      titulo: 'Datos y más',
      elementos: ['SQL y PostgreSQL', 'Administración de servidores', 'PLCs y automatización', 'Inglés intermedio'],
    },
  ],

  proyectos: [
    {
      nombre: 'Zaragoza a Paso',
      etiqueta: 'App propia · Máster',
      descripcion:
        'Rutas a pie accesibles por Zaragoza que esquivan obras, escaleras y ascensores averiados, con asistente de IA.',
      destacado: true,
      enlaces: [
        { texto: 'Abrir la app', url: 'https://zaragoza-a-paso.vercel.app', externo: true },
        { texto: 'Ver el código', url: 'https://github.com/Ballong03/zaragoza-accesible', externo: true },
      ],
      imagen: {
        src: '/img/zaragoza-a-paso.webp',
        alt: 'Logotipo de Zaragoza a Paso, navegación urbana inclusiva',
      },
    },
    {
      nombre: 'ERP y landing page',
      etiqueta: 'Scann Digital · En desarrollo',
      descripcion:
        'Diseño de un ERP para la gestión de la empresa y de su landing page, además de la administración de los servidores.',
      destacado: false,
      enlaces: [],
      nota: NOTA_EMPRESA,
      maqueta: 'panel',
    },
    {
      nombre: 'Investigación del almendro',
      etiqueta: 'Software Grupo Valero',
      descripcion: 'Aplicación en JavaServer Faces para un cliente que estudia la biología de los almendros.',
      destacado: false,
      enlaces: [],
      nota: NOTA_EMPRESA,
      maqueta: 'formulario',
    },
  ],

  experiencia: [
    { fecha: 'Sept. 2026 – actualidad', titulo: 'Full-stack en prácticas, Scann Digital', actual: true },
    { fecha: 'Mar. – may. 2026', titulo: 'Backend en prácticas, Software Grupo Valero', actual: false },
    { fecha: 'Abr. – jun. 2024', titulo: 'PLCs en prácticas, Base Sistemas y Suministros', actual: false },
  ],
  otraExperiencia: 'También camarero y monitor de tiempo libre: trato con la gente y trabajo en equipo.',

  formacion: [
    { fecha: '2026 – en curso', titulo: 'Máster en Desarrollo Web Avanzado', actual: true },
    { fecha: '2024 – 2026', titulo: 'CFGS Desarrollo de Aplicaciones Multiplataforma', actual: false },
    { fecha: '2022 – 2024', titulo: 'CFGS Automatización y Robótica Industrial', actual: false },
    { fecha: '2020 – 2022', titulo: 'Bachillerato Tecnológico', actual: false },
  ],

  busco: 'Busco puesto de desarrollador web, en front, back o full-stack. Escríbeme y hablamos.',
};
