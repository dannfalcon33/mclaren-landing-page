export type Language = 'es' | 'en';

export interface NavItemTranslation {
  readonly label: string;
  readonly href: string;
}

export interface GallerySlideTranslation {
  readonly alt: string;
  readonly highlight: string;
}

export interface LegalSectionTranslation {
  readonly heading: string;
  readonly body: readonly string[];
}

export interface LegalDocumentTranslation {
  readonly eyebrow: string;
  readonly title: string;
  readonly updatedAt: string;
  readonly notice: string;
  readonly sections: readonly LegalSectionTranslation[];
}

export interface SiteTranslations {
  readonly pageTitle: string;
  readonly nav: {
    readonly items: readonly NavItemTranslation[];
    readonly cta: string;
    readonly brandAria: string;
    readonly mainNavAria: string;
    readonly openMenuAria: string;
    readonly closeMenuAria: string;
    readonly mobileDrawerAria: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly titleLines: readonly { readonly text: string; readonly accent?: boolean }[];
    readonly titleAria: string;
    readonly description: string;
    readonly cta: string;
    readonly scrollLabel: string;
    readonly metricsAria: string;
    readonly metrics: readonly {
      readonly value: string;
      readonly unit: string;
      readonly label: string;
    }[];
  };
  readonly design: {
    readonly eyebrow: string;
    readonly titleLines: readonly string[];
    readonly titleAria: string;
    readonly description: string;
    readonly cta: string;
    readonly carAlt: string;
  };
  readonly tech: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly cta: string;
    readonly imageAlt: string;
  };
  readonly gallery: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly prevAria: string;
    readonly nextAria: string;
    readonly markersAria: string;
    readonly viewSlideAria: (index: number, highlight: string) => string;
    readonly slides: readonly GallerySlideTranslation[];
  };
  readonly dealership: {
    readonly eyebrow: string;
    readonly titleLines: readonly string[];
    readonly titleAria: string;
    readonly description: string;
    readonly cta: string;
    readonly imageAlt: string;
  };
  readonly finale: {
    readonly eyebrow: string;
    readonly titleLines: readonly string[];
    readonly titleAria: string;
    readonly cta: string;
    readonly carAlt: string;
  };
  readonly footer: {
    readonly brandAria: string;
    readonly navAria: string;
    readonly socialAria: string;
    readonly copyright: string;
    readonly terms: string;
    readonly privacy: string;
    readonly languageAria: string;
  };
  readonly booking: {
    readonly closeAria: string;
    readonly note: string;
    readonly fields: {
      readonly name: string;
      readonly namePlaceholder: string;
      readonly email: string;
      readonly emailPlaceholder: string;
      readonly phone: string;
      readonly phonePlaceholder: string;
      readonly showroom: string;
      readonly timeSlot: string;
      readonly date: string;
      readonly notes: string;
      readonly notesPlaceholder: string;
      readonly variant: string;
      readonly license: string;
    };
    readonly showrooms: readonly string[];
    readonly timeSlots: readonly string[];
    readonly variants: readonly string[];
    readonly appointment: {
      readonly eyebrow: string;
      readonly title: string;
      readonly subtitle: string;
      readonly submit: string;
    };
    readonly testDrive: {
      readonly eyebrow: string;
      readonly title: string;
      readonly subtitle: string;
      readonly submit: string;
    };
  };
  readonly thankYou: {
    readonly appointmentEyebrow: string;
    readonly testDriveEyebrow: string;
    readonly defaultEyebrow: string;
    readonly headingWithName: (name: string) => string;
    readonly defaultHeading: string;
    readonly appointmentDescription: string;
    readonly testDriveDescription: string;
    readonly defaultDescription: string;
    readonly referenceLabel: string;
    readonly showroomLabel: string;
    readonly vehicleLabel: string;
    readonly dateLabel: string;
    readonly backHome: string;
    readonly disclaimer: string;
  };
  readonly legal: {
    readonly backToLanding: string;
    readonly backHome: string;
    readonly viewTerms: string;
    readonly viewPrivacy: string;
    readonly noticeAria: string;
    readonly documents: {
      readonly terminos: LegalDocumentTranslation;
      readonly privacidad: LegalDocumentTranslation;
    };
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  es: {
    pageTitle:
      'McLaren 750S | Superdeportivo — Más ligero. Más rápido. Más emocionante.',
    nav: {
      items: [
        { label: 'Inicio', href: '#hero' },
        { label: 'Diseño', href: '#diseno' },
        { label: 'Tecnología', href: '#tecnologia' },
        { label: 'Galería', href: '#galeria' },
        { label: 'Concesionario', href: '#concesionarios' },
      ],
      cta: 'Reservar Prueba',
      brandAria: 'McLaren 750S — Inicio',
      mainNavAria: 'Navegación principal',
      openMenuAria: 'Abrir menú',
      closeMenuAria: 'Cerrar menú',
      mobileDrawerAria: 'Menú de navegación',
    },
    hero: {
      eyebrow: '750S',
      titleLines: [
        { text: 'MÁS LIGERO.' },
        { text: 'MÁS RÁPIDO.' },
        { text: 'MÁS EMOCIONANTE.', accent: true },
      ],
      titleAria: 'MÁS LIGERO. MÁS RÁPIDO. MÁS EMOCIONANTE.',
      description:
        'El McLaren 750S redefine el rendimiento, con una combinación perfecta de potencia, ligereza y diseño de vanguardia.',
      cta: 'Descubrir el 750S',
      scrollLabel: 'Desliza',
      metricsAria: 'Especificaciones principales',
      metrics: [
        { value: '750', unit: 'PS', label: 'POTENCIA MÁX.' },
        { value: '2.8', unit: 's', label: '0–100 km/h' },
        { value: '332', unit: 'km/h', label: 'VELOCIDAD MÁX.' },
      ],
    },
    design: {
      eyebrow: 'DISEÑO ICÓNICO',
      titleLines: ['Forma que', 'impulsa.'],
      titleAria: 'Forma que impulsa.',
      description:
        'Cada curva del 750S está diseñada para maximizar el flujo de aire, reducir el peso y llevar el rendimiento al siguiente nivel.',
      cta: 'Explorar diseño',
      carAlt: 'Detalle aerodinámico frontal del McLaren 750S en naranja papaya',
    },
    tech: {
      eyebrow: 'TECNOLOGÍA AVANZADA',
      title: 'Control total.',
      description:
        'Una experiencia de conducción más conectada, intuitiva y envolvente, con la última tecnología de McLaren.',
      cta: 'Conocer la tecnología',
      imageAlt:
        'Interior del puesto de conducción del McLaren 750S con volante en Alcantara, cuadro digital y pantalla central',
    },
    gallery: {
      eyebrow: 'GALERÍA',
      title: 'Una obra maestra en movimiento.',
      description:
        'Explora la silueta en fibra de carbono, las puertas diédricas y el puesto de conducción forjados para dominar el aire y el asfalto.',
      prevAria: 'Fotografía anterior',
      nextAria: 'Fotografía siguiente',
      markersAria: 'Seleccionar fotografía de fondo',
      viewSlideAria: (index, highlight) =>
        `Ver fotografía ${index}: ${highlight}`,
      slides: [
        {
          alt: 'McLaren 750S naranja papaya en vista tres cuartos frontal dentro de hangar industrial',
          highlight: 'Presencia escultórica en naranja Papaya.',
        },
        {
          alt: 'McLaren 750S vista frontal simétrica con faros LED encendidos',
          highlight: 'Óptica LED esculpida para cortar el viento.',
        },
        {
          alt: 'Perfil lateral completo del McLaren 750S resaltando su silueta aerodinámica y pinzas naranja',
          highlight: 'Silueta ultraligera con frenos carbocerámicos.',
        },
        {
          alt: 'Vista tres cuartos trasera del McLaren 750S con alerón activo y difusor en fibra de carbono',
          highlight: 'Alerón activo y difusor de fibra de carbono.',
        },
        {
          alt: 'Puerta diédrica abierta revelando los asientos baquet en fibra de carbono y cinturones naranja',
          highlight: 'Puertas diédricas y baquets de competición.',
        },
        {
          alt: 'Interior completo del puesto de conducción del McLaren 750S en Alcantara y fibra de carbono',
          highlight: 'Cabina en Alcantara enfocada al piloto.',
        },
      ],
    },
    dealership: {
      eyebrow: 'EN NUESTRO CONCESIONARIO',
      titleLines: ['Vive la', 'experiencia', 'McLaren.'],
      titleAria: 'Vive la experiencia McLaren.',
      description:
        'Visítanos y descubre el 750S en persona. Nuestro equipo está listo para brindarte una experiencia de compra única.',
      cta: 'Agendar una cita',
      imageAlt:
        'Concesionario oficial McLaren iluminado al atardecer con superdeportivos en exhibición',
    },
    finale: {
      eyebrow: 'McLAREN 750S',
      titleLines: ['El límite', 'es solo el comienzo.'],
      titleAria: 'El límite es solo el comienzo.',
      cta: 'Reservar Prueba de Manejo',
      carAlt:
        'McLaren 750S naranja papaya vista tres cuartos trasera envuelto en humo luminoso',
    },
    footer: {
      brandAria: 'McLaren — Volver al inicio',
      navAria: 'Navegación del pie de página',
      socialAria: 'Redes oficiales',
      copyright:
        '© 2026 McLaren 750S — Proyecto de portafolio (no afiliado a McLaren Automotive).',
      terms: 'Términos y Condiciones',
      privacy: 'Política de Privacidad',
      languageAria: 'Seleccionar idioma',
    },
    booking: {
      closeAria: 'Cerrar formulario',
      note: 'Demostración de portafolio — no se guardan ni envían datos reales.',
      fields: {
        name: 'Nombre completo',
        namePlaceholder: 'Ej. Carlos Mendoza',
        email: 'Correo electrónico',
        emailPlaceholder: 'carlos@ejemplo.com',
        phone: 'Teléfono',
        phonePlaceholder: '+34 600 000 000',
        showroom: 'Concesionario',
        timeSlot: 'Horario preferido',
        date: 'Fecha preferida',
        notes: 'Comentarios adicionales (opcional)',
        notesPlaceholder:
          'Preferencias de acabado, financiación o preguntas para el agente...',
        variant: 'Modelo preferido',
        license:
          'Confirmo contar con licencia de conducir vigente para la prueba de manejo.',
      },
      showrooms: [
        'McLaren Madrid',
        'McLaren Barcelona',
        'McLaren Miami',
        'McLaren Ciudad de México',
        'McLaren Londres',
      ],
      timeSlots: ['Mañana (10:00 – 13:00)', 'Tarde (15:00 – 19:00)'],
      variants: ['McLaren 750S Coupé', 'McLaren 750S Spider'],
      appointment: {
        eyebrow: 'CONCESIONARIO OFICIAL',
        title: 'Agendar cita con un agente',
        subtitle:
          'Completa tus datos para coordinar una visita privada y asesoría personalizada.',
        submit: 'Confirmar cita',
      },
      testDrive: {
        eyebrow: 'McLAREN 750S',
        title: 'Solicitar prueba de manejo',
        subtitle:
          'Completa tus datos para reservar tu experiencia al volante del McLaren 750S.',
        submit: 'Solicitar Prueba de Manejo',
      },
    },
    thankYou: {
      appointmentEyebrow: 'CITA CON ESPECIALISTA',
      testDriveEyebrow: 'PRUEBA DE MANEJO 750S',
      defaultEyebrow: 'SOLICITUD RECIBIDA',
      headingWithName: (name) => `Gracias, ${name}.`,
      defaultHeading: 'Gracias por tu solicitud.',
      appointmentDescription:
        'Tu cita con un agente especialista ha sido registrada. Nuestro equipo se pondrá en contacto contigo para confirmar tu visita privada.',
      testDriveDescription:
        'Tu solicitud de prueba de manejo para el McLaren 750S ha sido registrada. Un asesor coordinará contigo los detalles de la experiencia.',
      defaultDescription:
        'Hemos recibido tu solicitud correctamente. Nuestro equipo se pondrá en contacto contigo a la brevedad.',
      referenceLabel: 'Referencia',
      showroomLabel: 'Concesionario',
      vehicleLabel: 'Vehículo',
      dateLabel: 'Fecha solicitada',
      backHome: 'Volver al inicio',
      disclaimer:
        'Demostración de portafolio — no corresponde a una reserva comercial oficial de McLaren Automotive.',
    },
    legal: {
      backToLanding: 'Volver a la landing',
      backHome: 'Volver al inicio',
      viewTerms: 'Ver Términos y Condiciones',
      viewPrivacy: 'Ver Política de Privacidad',
      noticeAria: 'Aviso de portafolio',
      documents: {
        terminos: {
          eyebrow: 'DOCUMENTACIÓN LEGAL',
          title: 'Términos y Condiciones',
          updatedAt: 'Última actualización: Diciembre 2026',
          notice:
            'Aviso importante: Este sitio web es un proyecto personal de portafolio de diseño y desarrollo front-end con fines exclusivamente demostrativos y educativos. No es una página oficial ni una plataforma comercial o de ventas de McLaren Automotive.',
          sections: [
            {
              heading: '1. Naturaleza del sitio web',
              body: [
                'Esta landing page fue creada únicamente como pieza de portafolio profesional para demostrar habilidades de diseño editorial, arquitectura React y coreografía interactiva con GSAP.',
                'Ningún botón, enlace o llamado a la acción ("Reservar Prueba", "Agendar una cita", "Reservar Prueba de Manejo") constituye una oferta comercial vinculante, cotización real ni reserva oficial de vehículos.',
              ],
            },
            {
              heading: '2. Propiedad intelectual y marcas registradas',
              body: [
                'El nombre "McLaren", el modelo "750S", sus logotipos y las especificaciones técnicas referenciadas pertenecen exclusivamente a McLaren Automotive Limited y a sus respectivos titulares.',
                'Su uso en este proyecto es estrictamente demostrativo, sin ánimo de lucro y sin implicar afiliación, patrocinio, representación ni respaldo alguno por parte de McLaren Automotive.',
              ],
            },
            {
              heading: '3. Uso permitido del contenido',
              body: [
                'El visitante puede navegar e inspeccionar libremente la interfaz con fines de evaluación técnica o visual. Queda prohibido presentar este sitio como un canal oficial de venta, distribución o representación comercial de la marca.',
              ],
            },
            {
              heading: '4. Exactitud de la información',
              body: [
                'Las cifras de rendimiento (potencia, aceleración y velocidad máxima) y textos descriptivos se incluyen con carácter ilustrativo para recrear una experiencia editorial automotriz. Para información oficial y actualizada, consulta siempre los canales oficiales de McLaren Automotive.',
              ],
            },
            {
              heading: '5. Enlaces externos y limitación de responsabilidad',
              body: [
                'Este proyecto puede contener enlaces informativos hacia sitios o redes sociales oficiales de terceros. El autor del portafolio no controla ni asume responsabilidad por el contenido, disponibilidad o políticas de dichos sitios externos.',
              ],
            },
          ],
        },
        privacidad: {
          eyebrow: 'DOCUMENTACIÓN LEGAL',
          title: 'Política de Privacidad',
          updatedAt: 'Última actualización: Diciembre 2026',
          notice:
            'Aviso de portafolio: Esta página es una demostración técnica estática y no pertenece a McLaren Automotive. No recopilamos, almacenamos ni comercializamos datos personales de los visitantes.',
          sections: [
            {
              heading: '1. Datos que recopilamos',
              body: [
                'Esta landing page de portafolio no cuenta con bases de datos de usuarios, pasarelas de pago ni mecanismos de captura persistente de información personal identificable.',
                'La navegación por las secciones, la galería fotográfica y los formularios demostrativos ocurre completamente en memoria local y se descarta al instante.',
              ],
            },
            {
              heading: '2. Cookies y tecnologías de seguimiento',
              body: [
                'Este sitio no instala cookies de seguimiento, perfiles publicitarios ni analítica invasiva. Únicamente respeta configuraciones nativas del sistema como prefers-reduced-motion.',
              ],
            },
            {
              heading: '3. Recursos externos y tipografías',
              body: [
                'Para mostrar la dirección de arte editorial, la aplicación carga las tipografías Sora y Plus Jakarta Sans desde Google Fonts conforme a la política de privacidad de Google.',
              ],
            },
            {
              heading: '4. Enlaces a terceros',
              body: [
                'Los íconos sociales del pie de página redirigen a perfiles públicos externos (YouTube, Instagram, X y sitio oficial de McLaren). Al salir de este portafolio aplican exclusivamente las políticas de dichas plataformas.',
              ],
            },
            {
              heading: '5. Cambios en esta política',
              body: [
                'Esta política estándar puede actualizarse si el portafolio incorpora nuevas demostraciones interactivas. La fecha de vigencia siempre se indicará al inicio de este documento.',
              ],
            },
          ],
        },
      },
    },
  },
  en: {
    pageTitle:
      'McLaren 750S | Supercar — Lighter. Faster. More Exhilarating.',
    nav: {
      items: [
        { label: 'Home', href: '#hero' },
        { label: 'Design', href: '#diseno' },
        { label: 'Technology', href: '#tecnologia' },
        { label: 'Gallery', href: '#galeria' },
        { label: 'Dealership', href: '#concesionarios' },
      ],
      cta: 'Book Test Drive',
      brandAria: 'McLaren 750S — Home',
      mainNavAria: 'Main navigation',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      mobileDrawerAria: 'Navigation menu',
    },
    hero: {
      eyebrow: '750S',
      titleLines: [
        { text: 'LIGHTER.' },
        { text: 'FASTER.' },
        { text: 'MORE EXHILARATING.', accent: true },
      ],
      titleAria: 'LIGHTER. FASTER. MORE EXHILARATING.',
      description:
        'The McLaren 750S redefines performance, delivering an unrivalled balance of power, lightness, and cutting-edge design.',
      cta: 'Discover the 750S',
      scrollLabel: 'Scroll',
      metricsAria: 'Key performance specifications',
      metrics: [
        { value: '750', unit: 'PS', label: 'MAX POWER' },
        { value: '2.8', unit: 's', label: '0–100 km/h' },
        { value: '332', unit: 'km/h', label: 'TOP SPEED' },
      ],
    },
    design: {
      eyebrow: 'ICONIC DESIGN',
      titleLines: ['Form that', 'propels.'],
      titleAria: 'Form that propels.',
      description:
        'Every curve of the 750S is sculpted to maximize airflow, shed weight, and push performance to the next level.',
      cta: 'Explore design',
      carAlt: 'Aerodynamic front detail of the McLaren 750S in Papaya Orange',
    },
    tech: {
      eyebrow: 'ADVANCED TECHNOLOGY',
      title: 'Total control.',
      description:
        'A more connected, intuitive, and immersive driving experience powered by McLaren’s latest cockpit technology.',
      cta: 'Explore technology',
      imageAlt:
        'McLaren 750S driver cockpit featuring Alcantara steering wheel, digital cluster, and central touchscreen',
    },
    gallery: {
      eyebrow: 'GALLERY',
      title: 'A masterpiece in motion.',
      description:
        'Explore the carbon-fiber silhouette, dihedral doors, and driver-focused cockpit engineered to master air and tarmac.',
      prevAria: 'Previous photograph',
      nextAria: 'Next photograph',
      markersAria: 'Select background photograph',
      viewSlideAria: (index, highlight) =>
        `View photograph ${index}: ${highlight}`,
      slides: [
        {
          alt: 'Papaya Orange McLaren 750S front three-quarter view inside an industrial hangar',
          highlight: 'Sculpted presence in signature Papaya Orange.',
        },
        {
          alt: 'Symmetrical front view of the McLaren 750S with LED headlights illuminated',
          highlight: 'LED eye-sockets sculpted to slice through air.',
        },
        {
          alt: 'Full side profile of the McLaren 750S highlighting its aerodynamic lines and orange calipers',
          highlight: 'Ultralight profile with carbon-ceramic brakes.',
        },
        {
          alt: 'Rear three-quarter view of the McLaren 750S showing active wing and carbon fiber diffuser',
          highlight: 'Active rear wing and carbon-fiber diffuser.',
        },
        {
          alt: 'Open dihedral door revealing carbon-fiber racing bucket seats and orange seatbelts',
          highlight: 'Dihedral doors and carbon racing buckets.',
        },
        {
          alt: 'Full cockpit interior view of the McLaren 750S trimmed in Alcantara and carbon fiber',
          highlight: 'Driver-focused Alcantara and carbon cockpit.',
        },
      ],
    },
    dealership: {
      eyebrow: 'AT OUR DEALERSHIP',
      titleLines: ['Live the', 'McLaren', 'experience.'],
      titleAria: 'Live the McLaren experience.',
      description:
        'Visit us and discover the 750S in person. Our specialists are ready to craft an unforgettable bespoke journey.',
      cta: 'Schedule an appointment',
      imageAlt:
        'Official McLaren flagship showroom illuminated at twilight with supercars on display',
    },
    finale: {
      eyebrow: 'McLAREN 750S',
      titleLines: ['The limit', 'is just the beginning.'],
      titleAria: 'The limit is just the beginning.',
      cta: 'Book a Test Drive',
      carAlt:
        'Papaya Orange McLaren 750S rear three-quarter view surrounded by glowing smoke',
    },
    footer: {
      brandAria: 'McLaren — Back to top',
      navAria: 'Footer navigation',
      socialAria: 'Official social channels',
      copyright:
        '© 2026 McLaren 750S — Portfolio showcase project (not affiliated with McLaren Automotive).',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      languageAria: 'Select language',
    },
    booking: {
      closeAria: 'Close form',
      note: 'Portfolio demonstration — no real data is saved or transmitted.',
      fields: {
        name: 'Full name',
        namePlaceholder: 'e.g. Alex Mercer',
        email: 'Email address',
        emailPlaceholder: 'alex@example.com',
        phone: 'Phone number',
        phonePlaceholder: '+44 7700 900000',
        showroom: 'Showroom',
        timeSlot: 'Preferred time',
        date: 'Preferred date',
        notes: 'Additional notes (optional)',
        notesPlaceholder:
          'Specification preferences, bespoke options, or questions for our specialist...',
        variant: 'Preferred model',
        license:
          'I confirm I hold a valid driver’s license for the test drive experience.',
      },
      showrooms: [
        'McLaren Madrid',
        'McLaren Barcelona',
        'McLaren Miami',
        'McLaren Mexico City',
        'McLaren London',
      ],
      timeSlots: ['Morning (10:00 – 13:00)', 'Afternoon (15:00 – 19:00)'],
      variants: ['McLaren 750S Coupé', 'McLaren 750S Spider'],
      appointment: {
        eyebrow: 'OFFICIAL DEALERSHIP',
        title: 'Schedule an appointment',
        subtitle:
          'Fill in your details to coordinate a private showroom visit and tailored consultation.',
        submit: 'Confirm appointment',
      },
      testDrive: {
        eyebrow: 'McLAREN 750S',
        title: 'Request a test drive',
        subtitle:
          'Fill in your details to reserve your behind-the-wheel McLaren 750S experience.',
        submit: 'Book a Test Drive',
      },
    },
    thankYou: {
      appointmentEyebrow: 'SPECIALIST APPOINTMENT',
      testDriveEyebrow: '750S TEST DRIVE',
      defaultEyebrow: 'REQUEST RECEIVED',
      headingWithName: (name) => `Thank you, ${name}.`,
      defaultHeading: 'Thank you for your request.',
      appointmentDescription:
        'Your private appointment with a McLaren specialist has been registered. Our team will reach out shortly to confirm your visit.',
      testDriveDescription:
        'Your McLaren 750S test drive request has been registered. An advisor will contact you to coordinate your driving session.',
      defaultDescription:
        'We have received your request. Our team will get in touch with you shortly.',
      referenceLabel: 'Reference',
      showroomLabel: 'Dealership',
      vehicleLabel: 'Vehicle',
      dateLabel: 'Requested date',
      backHome: 'Back to home',
      disclaimer:
        'Portfolio demonstration — not an official commercial booking with McLaren Automotive.',
    },
    legal: {
      backToLanding: 'Back to landing',
      backHome: 'Back to home',
      viewTerms: 'View Terms & Conditions',
      viewPrivacy: 'View Privacy Policy',
      noticeAria: 'Portfolio notice',
      documents: {
        terminos: {
          eyebrow: 'LEGAL DOCUMENTATION',
          title: 'Terms & Conditions',
          updatedAt: 'Last updated: December 2026',
          notice:
            'Important notice: This website is an independent personal design and front-end engineering portfolio showcase built strictly for demonstration and educational purposes. It is not an official McLaren Automotive website or commercial sales platform.',
          sections: [
            {
              heading: '1. Nature of this website',
              body: [
                'This landing page was created solely as a professional portfolio piece to demonstrate editorial UI design, React architecture, and interactive GSAP choreography.',
                'No button, link, or call to action ("Book Test Drive", "Schedule an appointment", "Book a Test Drive") represents a binding commercial offer, quote, or real vehicle reservation.',
              ],
            },
            {
              heading: '2. Intellectual property & trademarks',
              body: [
                'The "McLaren" name, "750S" model designation, brand marks, and referenced specifications belong exclusively to McLaren Automotive Limited and their respective owners.',
                'Their use in this project is strictly non-commercial and illustrative, implying no affiliation, sponsorship, endorsement, or representation of McLaren Automotive.',
              ],
            },
            {
              heading: '3. Permitted use',
              body: [
                'Visitors may freely explore and review the interface for technical or visual evaluation. Presenting this project as an official retail or brand distribution channel is strictly prohibited.',
              ],
            },
            {
              heading: '4. Information accuracy',
              body: [
                'Performance figures (power, acceleration, and top speed) and editorial copy are presented for illustrative showcase purposes. Always refer to official McLaren Automotive channels for verified specifications and purchasing.',
              ],
            },
            {
              heading: '5. External links & limitation of liability',
              body: [
                'This showcase includes informational links to official third-party channels. The portfolio author does not control and assumes no responsibility for the content or policies of external websites.',
              ],
            },
          ],
        },
        privacidad: {
          eyebrow: 'LEGAL DOCUMENTATION',
          title: 'Privacy Policy',
          updatedAt: 'Last updated: December 2026',
          notice:
            'Portfolio notice: This site is a static technical demonstration not affiliated with McLaren Automotive. We do not collect, store, or sell visitor personal data.',
          sections: [
            {
              heading: '1. Information we collect',
              body: [
                'This portfolio landing page does not run user databases, payment gateways, or persistent personal-data collection mechanisms.',
                'All section navigation, gallery browsing, and interactive demo forms remain strictly ephemeral in memory and are discarded immediately.',
              ],
            },
            {
              heading: '2. Cookies & tracking technologies',
              body: [
                'This website sets no tracking cookies, advertising profiles, or invasive analytics. It only respects native OS preferences such as prefers-reduced-motion.',
              ],
            },
            {
              heading: '3. External resources & fonts',
              body: [
                'To deliver the editorial typography, this application loads Sora and Plus Jakarta Sans from Google Fonts in accordance with Google’s privacy policy.',
              ],
            },
            {
              heading: '4. Third-party links',
              body: [
                'Footer social icons link to external public profiles (YouTube, Instagram, X, and the official McLaren website). Once leaving this showcase, those platforms’ privacy policies apply exclusively.',
              ],
            },
            {
              heading: '5. Updates to this policy',
              body: [
                'This standard portfolio policy may be updated if new interactive demos are added in the future. The effective date will always appear at the top of this document.',
              ],
            },
          ],
        },
      },
    },
  },
};
