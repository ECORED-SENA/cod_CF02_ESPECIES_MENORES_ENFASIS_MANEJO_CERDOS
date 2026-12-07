export default {
  global: {
    Name: 'Manejo integral de la producción porcina',
    Description:
      'Este componente formativo desarrolla prácticas de manejo, alimentación, sanidad, bioseguridad y bienestar animal en la producción porcina. Relaciona las necesidades de cada etapa productiva con procedimientos seguros, registros y criterios de verificación. Orienta la dosificación de raciones, el uso responsable de productos veterinarios y la prevención de riesgos para sustentar decisiones técnicas y acciones de mejoramiento en la unidad productiva.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Manejo de la producción porcícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Manejo según etapas productivas',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Manejo del lechón durante el nacimiento, la lactancia y el destete',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo:
              'Prácticas de descolmillado, descole, marcación y castración',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Manejo de hembras gestantes y lactantes',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Registros productivos y de manejo',
            hash: 't_1_5',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Nutrición y alimentación porcina',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Principios de nutrición y requerimientos según etapa',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Alimentación por fases productivas',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Materias primas y alimentación alternativa',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Requerimientos y manejo del agua',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Dosificación, preparación y suministro de raciones',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo: 'Almacenamiento y conservación de alimentos',
            hash: 't_2_6',
          },
          {
            numero: '2.7',
            titulo: 'Relación entre manejo, alimentación y evaluación',
            hash: 't_2_7',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Bienestar animal en la producción porcina',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Principios y fundamentos del bienestar animal porcino',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Evaluación del bienestar y principales indicadores',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Manejo, comportamiento y reducción del estrés',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Bienestar durante las etapas y prácticas productivas',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo:
              'Transporte, manejo previo al sacrificio y mejora continua del bienestar',
            hash: 't_3_5',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Sanidad porcina',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Plan sanitario y prevención de enfermedades',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Principales enfermedades y reconocimiento de signos clínicos',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Vacunación según etapa productiva',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Desparasitación y uso de vermífugos',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Manejo seguro de medicamentos veterinarios',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Registros sanitarios y trazabilidad',
            hash: 't_4_6',
          },
          {
            numero: '4.7',
            titulo: 'Integración de la sanidad porcina',
            hash: 't_4_7',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Bienestar animal',
      significado:
        'estado físico y mental del cerdo en relación con las condiciones en las que vive, es manejado, transportado y, cuando corresponde, muere.',
    },
    {
      termino: 'Calostro',
      significado:
        'primera secreción de la glándula mamaria después del parto, rica en inmunoglobulinas, energía y nutrientes esenciales para la protección y supervivencia del lechón.',
    },
    {
      termino: 'Castración',
      significado:
        'procedimiento mediante el cual se elimina o inhibe la función reproductiva del macho, realizado bajo condiciones técnicas y de bienestar animal.',
    },
    {
      termino: 'Caudofagia',
      significado:
        'conducta anormal en la que los cerdos muerden la cola de sus compañeros de grupo.',
    },
    {
      termino: 'Destete',
      significado:
        'separación del lechón de la cerda y transición progresiva desde la alimentación láctea hacia una alimentación principalmente sólida.',
    },
    {
      termino: 'Enriquecimiento ambiental',
      significado:
        'mejora de la complejidad y funcionalidad del entorno para favorecer comportamientos apropiados y reducir conductas anormales.',
    },
    {
      termino: 'Gestación',
      significado:
        'periodo comprendido entre la fecundación y el parto, durante el cual se desarrolla el embrión o feto en la cerda.',
    },
    {
      termino: 'Lechón',
      significado:
        'cerdo desde el nacimiento hasta el final de la lactancia o hasta el destete, según el sistema productivo.',
    },
    {
      termino: 'Nutrición',
      significado:
        'proceso mediante el cual el organismo obtiene, utiliza y transforma los nutrientes necesarios para el mantenimiento, crecimiento, reproducción y producción.',
    },
    {
      termino: 'Porcicultura',
      significado:
        'actividad dedicada a la cría, manejo, alimentación, reproducción, sanidad y aprovechamiento productivo de los porcinos.',
    },
    {
      termino: 'Ración',
      significado:
        'cantidad de alimento suministrada a un animal o grupo de animales durante un periodo determinado, de acuerdo con sus requerimientos.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de identificar y seguir el historial de un animal, producto o proceso mediante registros durante las diferentes etapas de producción.',
    },
  ],
  referencias: [
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2020). Resolución 076509 de 2020, por medio de la cual se establecen los requisitos para obtener la certificación en Buenas Prácticas Ganaderas en la producción porcina.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2021). Resolución 115708 de 2021, por medio de la cual se establecen los requisitos para obtener la Autorización Sanitaria y de Inocuidad en los predios productores de animales destinados a la producción de carne y/o leche para el consumo humano.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2024a). Resolución 8940 de 2024, requisitos para la expedición de la Guía Sanitaria de Movilización Interna.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2024b). Resolución 16409 de 2024, por la cual se establecen los requisitos para la certificación en bienestar animal en la producción primaria pecuaria.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2025a). Metodología para evaluar bienestar animal en porcinos (versión 4.0).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2025b). Resolución 00008452 de 2025, por medio de la cual se modifica la Resolución ICA 00016409 de 2024.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Agricultura y Desarrollo Rural. (2020). Resolución 136 de 2020, por la cual se adopta el Manual de Condiciones de Bienestar Animal propias de cada una de las especies de producción en el sector agropecuario.',
      link: '',
    },
    {
      referencia:
        'Organización Mundial de Sanidad Animal. (s. f.). Código Sanitario para los Animales Terrestres. Capítulo 7.13. Bienestar animal y sistemas de producción de cerdos. ',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06. Responsable del ecosistema virtual de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Eliana Audrey Manchola Pérez',
          cargo: 'Experta temática',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya Peralta',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Fredy Fabian Ortiz Segura',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Robinson Javier Ordoñez Barreiro',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
