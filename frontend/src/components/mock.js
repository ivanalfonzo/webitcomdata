// Mock data para ITCOMDATA
export const mockData = {
  // Información de la empresa
  company: {
    name: "ITCOMDATA",
    tagline: "Infraestructura • Telecomunicaciones • Desarrollo • Datos",
    description: "Soluciones tecnológicas integrales para empresas que buscan innovar y crecer en el mundo digital.",
    phone: "+52 (55) 1234-5678",
    email: "contacto@itcomdata.com",
    address: "Ciudad de México, México",
    years: 2019
  },

  // Estadísticas para animaciones
  stats: [
    {
      id: 1,
      number: 5,
      suffix: "+",
      label: "Años de Experiencia",
      icon: "Clock"
    },
    {
      id: 2,
      number: 150,
      suffix: "+",
      label: "Proyectos Completados",
      icon: "CheckCircle"
    },
    {
      id: 3,
      number: 95,
      suffix: "%",
      label: "Clientes Satisfechos",
      icon: "Heart"
    },
    {
      id: 4,
      number: 24,
      suffix: "/7",
      label: "Soporte Técnico",
      icon: "HeadphonesIcon"
    }
  ],

  // Servicios principales
  services: [
    {
      id: 1,
      title: "Desarrollo de Software",
      description: "Aplicaciones web y móviles personalizadas con tecnologías de vanguardia",
      icon: "Code",
      features: ["Apps Web Responsivas", "Apps Móviles", "APIs RESTful", "Sistemas a Medida"],
      price: "Desde $15,000 MXN"
    },
    {
      id: 2,
      title: "Consultoría IT",
      description: "Asesoramiento estratégico para optimizar tu infraestructura tecnológica",
      icon: "Users",
      features: ["Auditorías IT", "Arquitectura de Sistemas", "Migración Cloud", "Seguridad Informática"],
      price: "Desde $5,000 MXN"
    },
    {
      id: 3,
      title: "Venta de Hardware",
      description: "Equipos de cómputo y servidores de las mejores marcas del mercado",
      icon: "Server",
      features: ["Servidores Empresariales", "Equipos de Red", "Almacenamiento", "Soporte Técnico"],
      price: "Cotización personalizada"
    },
    {
      id: 4,
      title: "Hosting Web",
      description: "Alojamiento web confiable y rápido para tu presencia en línea",
      icon: "Globe",
      features: ["99.9% Uptime", "SSL Gratuito", "Backups Diarios", "Panel cPanel"],
      price: "Desde $299 MXN/mes"
    },
    {
      id: 5,
      title: "Servidores VPS",
      description: "Servidores virtuales privados con máximo rendimiento y control total",
      icon: "Monitor",
      features: ["SSD NVMe", "Root Access", "IP Dedicada", "Escalabilidad"],
      price: "Desde $899 MXN/mes"
    }
  ],

  // Proyectos del portafolio
  portfolio: [
    {
      id: 1,
      title: "E-commerce Retail",
      category: "Desarrollo Web",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Plataforma de comercio electrónico con más de 10,000 productos",
      technologies: ["React", "Node.js", "MongoDB"],
      year: "2024"
    },
    {
      id: 2,
      title: "Sistema ERP Empresarial",
      category: "Software Personalizado",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Sistema integral de gestión empresarial para manufactura",
      technologies: ["Python", "Django", "PostgreSQL"],
      year: "2024"
    },
    {
      id: 3,
      title: "Infraestructura Cloud",
      category: "Consultoría IT",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Migración completa a AWS para empresa logística",
      technologies: ["AWS", "Docker", "Kubernetes"],
      year: "2023"
    },
    {
      id: 4,
      title: "App Móvil Fintech",
      category: "Desarrollo Móvil",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Aplicación de pagos y transferencias con biometría",
      technologies: ["React Native", "Firebase", "Stripe"],
      year: "2023"
    }
  ],

  // Equipo (para sección Nosotros)
  team: [
    {
      id: 1,
      name: "Carlos Rodríguez",
      position: "CEO & Fundador",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "15+ años liderando proyectos tecnológicos innovadores"
    },
    {
      id: 2,
      name: "Ana García",
      position: "CTO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Especialista en arquitectura de software y cloud computing"
    },
    {
      id: 3,
      name: "Miguel Torres",
      position: "Lead Developer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Experto en desarrollo full-stack y metodologías ágiles"
    },
    {
      id: 4,
      name: "Laura Mendez",
      position: "Consultora Senior",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Especialista en transformación digital empresarial"
    }
  ],

  // Testimonios
  testimonials: [
    {
      id: 1,
      name: "Roberto Silva",
      company: "TechCorp México",
      position: "Director General",
      content: "ITCOMDATA transformó completamente nuestra infraestructura IT. El equipo es excepcional y los resultados superaron nuestras expectativas.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 2,
      name: "María López",
      company: "Retail Plus",
      position: "Gerente IT",
      content: "Su plataforma de e-commerce aumentó nuestras ventas en un 300%. Profesionalismo y calidad garantizada.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 3,
      name: "Alejandro Ruiz",
      company: "StartupMX",
      position: "Fundador",
      content: "Nos ayudaron desde el concepto hasta el lanzamiento. Su expertise técnico es invaluable para cualquier startup.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ]
};