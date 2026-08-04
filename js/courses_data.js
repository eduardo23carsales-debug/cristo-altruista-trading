/* ==========================================================================
   CRISTO ALTRUISTA TRADING - BASE DE DATOS DE CURSOS Y LECCIONES
   ========================================================================== */

const COURSES_DATA = [
    {
        id: "clase-1",
        title: "Introducción a Opciones Financieras: Calls vs Puts",
        category: "opciones",
        categoryLabel: "Opciones Financieras",
        level: "Principiante",
        duration: "18 min",
        description: "Aprende qué es un contrato Call y Put, cómo funcionan las primas y cómo empezar a operar opciones sin arriesgar capital real.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Embed URL para reproducción modal
        thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "clase-2",
        title: "Estructura de Mercado y Acción del Precio",
        category: "analisis-tecnico",
        categoryLabel: "Análisis Técnico",
        level: "Principiante",
        duration: "24 min",
        description: "Aprende a identificar tendencias alcistas y bajistas, máximos y mínimos más altos, y zonas clave de liquidez.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "clase-3",
        title: "Regla del 1%: Cómo Proteger tu Cuenta de Pérdidas",
        category: "gestion-riesgo",
        categoryLabel: "Gestión de Riesgo",
        level: "Todos los Niveles",
        duration: "15 min",
        description: "El secreto del 90% de los traders rentables: cómo calcular tu tamaño de posición exacto antes de presionar el botón de compra.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "clase-4",
        title: "Psicotrading: Superando el Miedo y la Codicia (FOMO)",
        category: "psicotrading",
        categoryLabel: "Psicología",
        level: "Intermedio",
        duration: "20 min",
        description: "Cómo controlar las emociones al operar en vivo, evitar sobreoperar y mantener la disciplina frente a rachas negativas.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "clase-5",
        title: "Selección de Strikes y Expiración en Opciones (ATM, ITM, OTM)",
        category: "opciones",
        categoryLabel: "Opciones Financieras",
        level: "Intermedio",
        duration: "28 min",
        description: "Entiende la diferencia entre comprar opciones a dinero (ATM), dentro de dinero (ITM) o fuera de dinero (OTM) para maximizar tu retorno.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "clase-6",
        title: "Patrones de Velas de Alta Probabilidad (Engulfing, Pinbars)",
        category: "analisis-tecnico",
        categoryLabel: "Análisis Técnico",
        level: "Principiante",
        duration: "22 min",
        description: "Las 4 configuraciones de velas japonesas que señalan giros de tendencia con alta precisión en gráficos de 5m y 15m.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80"
    }
];
