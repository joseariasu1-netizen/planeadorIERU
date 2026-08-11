// ==========================================
// ESTADO GLOBAL Y CONFIGURACIÓN
// ==========================================
let state = {
    subject: 'Matematicas',
    grade: 'Undécimo',
    period: 1,
    week: 1,
    viewMode: 'semanal',
    isStudentVersion: false,
    apiKey: localStorage.getItem('gemini_api_key') || '',
    aiCustomPlan: '',
    currentModalType: ''
};

const periodConfig = [
    { id: 1, name: 'Primer Periodo', weeks: 13 },
    { id: 2, name: 'Segundo Periodo', weeks: 13 },
    { id: 3, name: 'Tercer Periodo', weeks: 14 }
];

// ==========================================
// MALLA CURRICULAR INTEGRADA
// ==========================================
const mallaCurricular = {
    'Matematicas': {
        'Sexto': {
            1: { pensamiento: 'Pensamiento Numérico', dba: 'DBA 1: Interpreta naturales.', saber: 'Sistema decimal.', hacer: 'Polinomios aritméticos.', semanas: ['Sistemas de Numeración', 'Recta numérica y orden', 'Adición de Naturales', 'Sustracción y ecuaciones aditivas', 'Multiplicación y propiedades', 'División exacta e inexacta', 'Polinomios aritméticos', 'Potenciación', 'Radicación exacta', 'Logaritmación básica', 'Criterios de divisibilidad', 'Números Primos y Compuestos', 'MCM y MCD'] },
            2: { pensamiento: 'Pensamiento Numérico (Racionales)', dba: 'DBA 2: Racionales.', saber: 'Fracciones.', hacer: 'Operaciones Q.', semanas: ['Concepto de fracción', 'Fracciones equivalentes', 'Fracciones propias e impropias', 'Orden de fracciones', 'Suma y resta de fracciones homogéneas', 'Suma y resta de fracciones heterogéneas', 'Multiplicación de fracciones', 'División de fracciones', 'Concepto de número decimal', 'Conversión fracción-decimal', 'Suma y resta con decimales', 'Multiplicación/división decimales', 'Problemas con Racionales'] },
            3: { pensamiento: 'Pensamiento Espacial', dba: 'DBA 6: Geometría.', saber: 'Figuras planas.', hacer: 'Áreas y perímetros.', semanas: ['Punto, recta, plano', 'Ángulos', 'Triángulos', 'Cuadriláteros', 'Perímetros', 'Área cuadrado/rectángulo', 'Área del triángulo', 'Círculo y circunferencia', 'Área del círculo', 'Polígonos regulares', 'Perímetro irregular', 'Descomposición de figuras', 'Conversión de unidades', 'Repaso geométrico'] }
        },
        'Séptimo': {
            1: { pensamiento: 'Pensamiento Numérico (Enteros)', dba: 'DBA 1: Enteros.', saber: 'Enteros positivos y negativos.', hacer: 'Ley de signos.', semanas: ['Recta numérica Z', 'Valor absoluto', 'Orden en Z', 'Suma de enteros', 'Resta de enteros', 'Supresión de signos', 'Multiplicación Z', 'División Z', 'Polinomios en Z', 'Potenciación Z', 'Propiedades potenciación', 'Radicación Z', 'Evaluación Z'] },
            2: { pensamiento: 'Pensamiento Numérico', dba: 'DBA 2: Racionales en Q.', saber: 'Estructura Q.', hacer: 'Algoritmos en Q.', semanas: ['Conjunto Q', 'Racionales en recta', 'Suma/resta Q', 'Multiplicación/división Q', 'Decimales', 'Polinomios en Q', 'Potenciación y radicación Q', 'Ecuaciones primer grado', 'Ecuaciones multiplicativas', 'Problemas de ecuaciones', 'Razón y proporción', 'Propiedad de proporciones', 'Aplicación de proporciones'] },
            3: { pensamiento: 'Pensamiento Variacional', dba: 'DBA 3 y 7: Proporcionalidad.', saber: 'Magnitudes directas/inversas.', hacer: 'Regla de tres.', semanas: ['Magnitudes proporcionales', 'Regla de tres directa', 'Magnitudes inversas', 'Regla de tres inversa', 'Regla de tres compuesta', 'Porcentajes', 'Problemas financieros', 'Polígonos', 'Ángulos interiores', 'Traslación', 'Rotación', 'Reflexión', 'Plano Cartesiano', 'Ubicación de coordenadas'] }
        },
        'Octavo': {
            1: { pensamiento: 'Pensamiento Variacional y Álgebra', dba: 'DBA 2: Álgebra básica.', saber: 'Expresiones algebraicas.', hacer: 'Operaciones con polinomios.', semanas: ['Lenguaje algebraico', 'Término algebraico', 'Términos semejantes', 'Adición de polinomios', 'Sustracción de polinomios', 'Multiplicación monomios', 'Monomio por polinomio', 'Multiplicación de polinomios', 'División monomios', 'Polinomio entre monomio', 'División de polinomios', 'División sintética', 'Aplicación geométrica'] },
            2: { pensamiento: 'Pensamiento Variacional', dba: 'DBA 3: Factorización.', saber: 'Productos notables.', hacer: 'Factoriza polinomios.', semanas: ['Cuadrado de un binomio', 'Suma por diferencia', 'Cubo de un binomio', 'Triángulo de Pascal', 'Factor Común', 'Factor Común por Agrupación', 'Diferencia de Cuadrados', 'Trinomio Cuadrado Perfecto', 'Trinomio x²+bx+c', 'Trinomio ax²+bx+c', 'Suma/diferencia de cubos', 'Miscelánea de factorización 1', 'Miscelánea de factorización 2'] },
            3: { pensamiento: 'Pensamiento Métrico', dba: 'DBA 6: Ecuaciones y Pitágoras.', saber: 'Propiedades de igualdad.', hacer: 'Despeje de fórmulas.', semanas: ['Ecuaciones lineales', 'Ecuaciones con paréntesis', 'Ecuaciones fraccionarias', 'Despeje de fórmulas', 'Problemas de ecuaciones', 'Problemas fraccionarios', 'Inecuaciones lineales', 'Teorema de Pitágoras', 'Aplicaciones de Pitágoras', 'Prismas', 'Cuerpos redondos', 'Cono y cilindro', 'Volumen de esferas', 'Conversión de unidades'] }
        },
        'Noveno': {
            1: { pensamiento: 'Sistemas Algebraicos', dba: 'DBA 2: Sistemas 2x2.', saber: 'Estructura lineal 2x2.', hacer: 'Métodos analíticos.', semanas: ['Función lineal', 'Pendiente', 'Sistemas 2x2 gráficos', 'Sustitución', 'Igualación', 'Reducción', 'Determinantes (Cramer)', 'Modelación 2x2', 'Modelación avanzada', 'Análisis de soluciones', 'Sistemas 3x3', 'Eliminación 3x3', 'Problemas 3x3'] },
            2: { pensamiento: 'Pensamiento Numérico', dba: 'DBA 3: Reales y Cuadráticas.', saber: 'Irracionales y parábolas.', hacer: 'Radicales y ecuaciones.', semanas: ['Números Reales e Irracionales', 'Radicación y simplificación', 'Suma/resta radicales', 'Multiplicación/división radicales', 'Racionalización', 'Racionalización conjugado', 'Ecuaciones radicales', 'Función Cuadrática Vértice', 'Gráfica de parábola', 'Ecuaciones cuadráticas (Factorización)', 'Fórmula general cuadrática', 'Discriminante', 'Aplicación cuadrática'] },
            3: { pensamiento: 'Pensamiento Espacial', dba: 'DBA 7: Semejanza.', saber: 'Criterios geométricos.', hacer: 'Teorema de Thales.', semanas: ['Función Exponencial', 'Ecuaciones exponenciales', 'Sucesiones', 'Progresiones Aritméticas', 'Progresiones Geométricas', 'Ángulos entre paralelas', 'Semejanza de triángulos', 'Criterios de semejanza', 'Teorema de Thales', 'Aplicaciones de Thales', 'Volumen esferas/conos', 'Sólidos de revolución', 'Miscelánea geométrica', 'Taller Pre-Saber'] }
        },
        'Décimo': {
            1: { pensamiento: 'Trigonometría y Estadística', dba: 'DBA 3 y 10: Trigonometría.', saber: 'Razones y conteo.', hacer: 'Triángulos y probabilidad.', semanas: ['Ángulos y sistemas de medida', 'Grados y Radianes', 'Razones trigonométricas', 'Triángulos rectángulos', 'Ángulos de elevación/depresión', 'Círculo trigonométrico', 'Función Seno y Coseno', 'Permutaciones sin repetición', 'Combinaciones simples', 'Principio fundamental del conteo', 'Variables estadísticas', 'Tablas de frecuencia agrupada', 'Histogramas y ojivas'] },
            2: { pensamiento: 'Identidades y Probabilidad', dba: 'DBA 3 y 10: Identidades.', saber: 'Relaciones condicionales.', hacer: 'Demostraciones y P(A|B).', semanas: ['Identidades fundamentales', 'Demostración de identidades', 'Suma y diferencia de ángulos', 'Ley del Seno', 'Ley del Coseno', 'Probabilidad de eventos compuestos', 'Probabilidad Condicional P(A|B)', 'Regla de la Multiplicación', 'Eventos independientes', 'Diagramas de árbol', 'Medidas de Tendencia Central', 'Media y Mediana agrupada', 'Taller probabilístico'] },
            3: { pensamiento: 'Geometría Analítica e Inferencia', dba: 'DBA 5 y 10: Cónicas y Bayes.', saber: 'Cónicas y Bayes.', hacer: 'Gráficas cónicas.', semanas: ['Distancia entre dos puntos', 'La Línea Recta y pendiente', 'La Circunferencia (Ecuación)', 'La Parábola (Elementos)', 'La Elipse y ecuación', 'La Hipérbola', 'Probabilidad Total', 'El Teorema de Bayes', 'Aplicaciones del Teorema de Bayes', 'Variables aleatorias discretas', 'Esperanza matemática', 'Medidas de Dispersión', 'Repaso Analítico'] }
        },
        'Undécimo': {
            1: { pensamiento: 'Pre-Saber e Inferencia', dba: 'DBA 1, 3 y 7: Inecuaciones.', saber: 'Inecuaciones y estadística.', hacer: 'Razonamiento cuantitativo.', semanas: ['Inecuaciones y Valor Absoluto', 'Funciones: Dominio y Rango', 'Límites: Concepto intuitivo', 'Límites al infinito y asíntotas', 'Lectura de Gráficas Matemáticas', 'Técnicas de descarte ICFES', 'Simulacro Diagnóstico Saber 11', 'Probabilidad Simple (ICFES)', 'Probabilidad Condicional y Bayes', 'Variables Aleatorias Discretas', 'Esperanza y Varianza', 'Distribución Binomial', 'Simulacro Integral'] },
            2: { pensamiento: 'Preparación Saber 11', dba: 'DBA 3 y 7: Modelación.', saber: 'Geometría espacial.', hacer: 'Simulacros ICFES.', semanas: ['Geometría Espacial (Repaso)', 'Trigonometría aplicada (Repaso)', 'Razonamiento Cuantitativo Estadístico', 'Tablas de doble entrada (ICFES)', 'Simulacro Matemáticas 1', 'Retroalimentación Simulacro 1', 'Simulacro Matemáticas 2', 'Retroalimentación Simulacro 2', 'Simulacro Integral', 'Ajustes finales y manejo ansiedad', 'PRESENTACIÓN PRUEBAS SABER 11', 'Análisis de la Prueba Estado', 'Proyección vocacional'] },
            3: { pensamiento: 'Cálculo y Distribución Normal', dba: 'DBA 3 y 7: Derivadas.', saber: 'Derivada y Campana Gauss.', hacer: 'Optimización.', semanas: ['Tasa de variación instantánea', 'Concepto de Derivada', 'Reglas de derivación', 'Derivada producto y cociente', 'Regla de la Cadena', 'Crecimiento y decrecimiento', 'Máximos y Mínimos (Optimización)', 'Introducción a la Integral', 'Área bajo la curva', 'Variables Aleatorias Continuas', 'Introducción a la Distribución Normal', 'Campana de Gauss y Regla Empírica', 'Manejo Tabla Z y Tipificación', 'Cierre académico'] }
        }
    },
    'Estadistica': {
        'Sexto': {
            1: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA 10: Estadística descriptiva.', saber: 'Población y muestra.', hacer: 'Recolección de datos.', semanas: ['Concepto de Estadística', 'Población y Muestra', 'Variables cualitativas y cuantitativas', 'Técnicas de recolección', 'Diseño de encuestas simples', 'Aplicación de encuestas', 'Organización en listas', 'Tablas de conteo', 'Frecuencia absoluta', 'Frecuencia relativa', 'Pictogramas', 'Gráficos de barras simples', 'Evaluación del periodo'] },
            2: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA 10: Tablas de frecuencia.', saber: 'Organización tabular.', hacer: 'Construcción de gráficos.', semanas: ['Frecuencia acumulada', 'Tablas de frecuencia completa', 'Gráficos de barras comparativas', 'Gráficos de líneas', 'Diagramas de puntos', 'Gráfico Circular (Pastel)', 'Uso del transportador', 'Construcción de circulares', 'Análisis visual', 'Interpretación de tablas', 'Errores en gráficos', 'Taller gráfico', 'Evaluación formativa'] },
            3: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA 10: Medidas centrales.', saber: 'Moda, Mediana y Media.', hacer: 'Cálculo de tendencias.', semanas: ['Moda (No agrupados)', 'Moda bimodal', 'Mediana (No agrupados)', 'Mediana par e impar', 'Media Aritmética', 'Cálculo promedios', 'Comparación de medidas', '¿Qué medida representa mejor?', 'Resolución problemas', 'Proyecto estadístico 1', 'Proyecto estadístico 2', 'Sustentación', 'Evaluación final'] }
        },
        'Séptimo': {
            1: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Recolección y tabulación.', saber: 'Formulación de preguntas.', hacer: 'Muestreo y tabulación.', semanas: ['El ciclo de la investigación', 'Formulación de preguntas', 'Elaboración de cuestionarios', 'Muestreo aleatorio simple', 'Aplicación del instrumento', 'Tabulación cualitativa', 'Tabulación cuantitativa', 'Frecuencia Absoluta', 'Frecuencia Relativa', 'Frecuencia Acumulada', 'Gráficos de líneas', 'Tendencias poblacionales', 'Evaluación'] },
            2: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Probabilidad y conteo.', saber: 'Experimentos aleatorios.', hacer: 'Diagramas de árbol.', semanas: ['Experimentos deterministas/aleatorios', 'Espacio muestral', 'Sucesos posibles e imposibles', 'Principio multiplicativo', 'Principio aditivo', 'El Diagrama de Árbol', 'Árbol (2 y 3 variables)', 'Combinaciones simples', 'Problemas de combinatoria', 'Análisis probabilístico', 'Juegos de azar', 'Simulacros de probabilidad', 'Evaluación'] },
            3: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Probabilidad simple.', saber: 'Regla de Laplace.', hacer: 'Cálculo de probabilidad.', semanas: ['Polígonos de frecuencia', 'Construcción sobre histogramas', 'Concepto de Probabilidad', 'Regla de Laplace', 'Probabilidad simple', 'Fracción, decimal, porcentaje', 'Eventos independientes', 'Cálculo eventos independientes', 'Análisis comparativo', 'Problemas del contexto', 'Feria de probabilidad', 'Sustentación', 'Evaluación final'] }
        },
        'Octavo': {
            1: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Datos agrupados.', saber: 'Concepto de intervalo.', hacer: 'Tablas agrupadas.', semanas: ['Manejo grandes volúmenes de datos', 'Rango estadístico', 'Regla de Sturges', 'Amplitud de intervalo', 'Límites reales de clase', 'Marca de clase', 'Tablas de frecuencia agrupada 1', 'Tablas de frecuencia agrupada 2', 'Histogramas', 'Ojiva o Polígono de frecuencias', 'Interpretación de Histogramas', 'Comparación de gráficos', 'Evaluación Datos Agrupados'] },
            2: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Tendencia central agrupada.', saber: 'Fórmulas tendencia agrupada.', hacer: 'Cálculo media/mediana agrupada.', semanas: ['Media para agrupados', 'Media con marcas de clase', 'Moda agrupada (Clase modal)', 'Mediana agrupada (Clase mediana)', 'Cálculo Mediana agrupada', 'Asimetría (Media vs Mediana)', '¿Cuál representa mejor?', 'Casos reales (Sueldos)', 'Problemas estadísticos', 'Uso de Excel en agrupados', 'Taller Tendencia Central', 'Socialización', 'Evaluación formativa'] },
            3: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Dispersión.', saber: 'Medidas de dispersión.', hacer: 'Varianza y Desviación.', semanas: ['Concepto de Dispersión', 'Rango intercuartílico', 'Desviación media absoluta', 'La Varianza', 'Cálculo de Varianza', 'Desviación Estándar', 'Interpretación de Desviación', 'Coeficiente de Variación', 'Comparación de dispersión', 'Dispersión en agrupados', 'Control de calidad', 'Proyecto estadístico', 'Evaluación Final'] }
        },
        'Noveno': {
            1: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Probabilidad condicional.', saber: 'Eventos excluyentes.', hacer: 'Regla de la adición.', semanas: ['Repaso Espacio Muestral', 'Operaciones con conjuntos', 'Eventos Mutuamente Excluyentes', 'Regla de la Adición', 'Diagramas de Venn y probabilidad', 'Probabilidad del complemento', 'Tablas de contingencia', 'Probabilidad en contingencia', 'Problemas complejos', 'Probabilidad condicional básica', 'Aplicaciones vida real', 'Taller profundización', 'Evaluación'] },
            2: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Medidas de posición.', saber: 'Cuartiles y deciles.', hacer: 'Diagramas de caja.', semanas: ['Medidas de Posición', 'Los Cuartiles', 'Cuartiles (Datos no agrupados)', 'Cuartiles (Datos agrupados)', 'Deciles y Percentiles', 'Interpretación de Percentiles', 'Rango Intercuartílico', 'Valores atípicos (Outliers)', 'Diagrama de Caja (Boxplot)', 'Construcción de Diagrama de Caja', 'Comparación de distribuciones', 'Taller análisis gráfico', 'Evaluación formativa'] },
            3: { pensamiento: 'Pensamiento Aleatorio', dba: 'DBA: Correlación lineal.', saber: 'Correlación y dispersión.', hacer: 'Estudio estadístico.', semanas: ['Repaso medidas estadísticas', 'Correlación lineal (Intuitiva)', 'Gráficos de dispersión', 'Tipos de correlación', 'Línea de tendencia', 'Interpretación de correlación', 'Estudio de caso: Planteamiento', 'Estudio de caso: Análisis', 'Estudio de caso: Dispersión', 'Sustentación de proyectos', 'Nociones de combinatoria avanzada', 'Evaluación final sumativa', 'Cierre año académico'] }
        }
    }
};

const examMetadata = {
    competencias: ['Interpretación y representación', 'Formulación y ejecución', 'Argumentación'],
    procesos: ['Comunicación', 'Modelación', 'Resolución de problemas', 'Razonamiento', 'Representación'],
    bloom: {
        Bajo: ['Recordar', 'Comprender'],
        Medio: ['Aplicar', 'Analizar'],
        Alto: ['Evaluar', 'Crear']
    }
};

// ==========================================
// FUNCIONES DE CONTROL Y MODAL
// ==========================================
function initApp() {
    if (state.apiKey) {
        document.getElementById('api-key-input').value = state.apiKey;
    }
    const gradeSelect = document.getElementById('grade-select');
    gradeSelect.innerHTML = '';
    Object.keys(mallaCurricular['Matematicas']).forEach(g => {
        let option = document.createElement('option');
        option.value = g; option.textContent = `Grado ${g}`;
        gradeSelect.appendChild(option);
    });
    gradeSelect.value = state.grade;

    const periodSelect = document.getElementById('period-select');
    periodSelect.innerHTML = '';
    periodConfig.forEach(p => {
        let option = document.createElement('option');
        option.value = p.id; option.textContent = `${p.name} (${p.weeks} Semanas)`;
        periodSelect.appendChild(option);
    });
    periodSelect.value = state.period;

    actualizarSelectoresAsignatura();
    updateUI();
}

function actualizarSelectoresAsignatura() {
    const gradeVal = document.getElementById('grade-select').value;
    const optEstadistica = document.getElementById('opt-estadistica');
    const subjectSelect = document.getElementById('subject-select');

    if (gradeVal === 'Décimo' || gradeVal === 'Undécimo') {
        optEstadistica.style.display = 'none';
        subjectSelect.value = 'Matematicas';
        state.subject = 'Matematicas';
    } else {
        optEstadistica.style.display = 'block';
    }
}

function saveApiKey() {
    const key = document.getElementById('api-key-input').value.trim();
    if (key) {
        state.apiKey = key;
        localStorage.setItem('gemini_api_key', key);
        alert('¡API Key guardada con éxito! Ahora puedes generar clases, talleres y exámenes 100% personalizados con IA.');
    } else {
        alert('Por favor introduce una clave de Gemini válida.');
    }
}

// APERTURA DE MODAL
function openModal(type) {
    state.currentModalType = type;
    const modalOverlay = document.getElementById('modal-overlay');
    const printContent = document.getElementById('print-content');
    const toggleStudentBtn = document.getElementById('toggle-student-btn');
    const modalTitle = document.getElementById('modal-title-display');

    modalOverlay.classList.remove('hidden');
    modalOverlay.classList.add('flex');
    state.isStudentVersion = false;

    if (type === 'taller') {
        modalTitle.innerHTML = '<i data-lucide="file-text" class="text-red-700"></i> Taller Formativo de la Semana ' + state.week;
        toggleStudentBtn.classList.remove('hidden');
        toggleStudentBtn.innerHTML = '<i data-lucide="users" class="w-4 h-4 inline mr-1"></i> Versión Estudiante (Ocultar Solución)';
        printContent.innerHTML = renderStandardTallerDocument();
    } else {
        let examTypeNum = 1;
        let title = "Examen de Seguimiento 1";
        if (type === 'exam2') { examTypeNum = 2; title = "Examen de Seguimiento 2"; }
        if (type === 'exam3') { examTypeNum = 3; title = "Examen Final Tipo Saber 11"; }

        modalTitle.innerHTML = '<i data-lucide="file-check-2" class="text-emerald-700"></i> ' + title + ' - Grado ' + state.grade;
        toggleStudentBtn.classList.remove('hidden');
        toggleStudentBtn.innerHTML = '<i data-lucide="users" class="w-4 h-4 inline mr-1"></i> Versión Estudiante (Ocultar Respuestas)';
        printContent.innerHTML = generateExpertExam(state.subject, state.grade, state.period, examTypeNum);
    }

    document.getElementById('native-print-view').innerHTML = printContent.innerHTML;
    lucide.createIcons();
}

function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('modal-overlay').classList.remove('flex');
}

function toggleStudentVersion() {
    state.isStudentVersion = !state.isStudentVersion;
    const els = document.querySelectorAll('.student-hidden');
    const correctEls = document.querySelectorAll('.student-hidden-correct');
    const btn = document.getElementById('toggle-student-btn');

    if (state.isStudentVersion) {
        els.forEach(el => el.style.display = 'none');
        correctEls.forEach(el => { el.style.backgroundColor = 'transparent'; el.style.borderColor = 'transparent'; el.style.color = 'inherit'; });
        btn.innerHTML = '<i data-lucide="eye" class="w-4 h-4 inline mr-1"></i> Versión Docente (Mostrar Respuestas)';
        btn.className = "px-4 py-2 bg-red-100 text-red-700 text-xs font-bold rounded-lg hover:bg-red-200 transition flex items-center gap-1";
    } else {
        els.forEach(el => el.style.display = '');
        correctEls.forEach(el => { el.style.backgroundColor = '#f0fdf4'; el.style.borderColor = '#22c55e'; el.style.color = '#166534'; });
        btn.innerHTML = '<i data-lucide="users" class="w-4 h-4 inline mr-1"></i> Versión Estudiante (Ocultar Respuestas)';
        btn.className = "px-4 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg hover:bg-indigo-200 transition flex items-center gap-1";
    }

    document.getElementById('native-print-view').innerHTML = document.getElementById('print-content').innerHTML;
    lucide.createIcons();
}

function renderStandardTallerDocument() {
    const data = getContent(state.subject, state.grade, state.period, state.week);
    const periodName = periodConfig.find(p => p.id === state.period).name;

    let practicaHtml = data.taller.practica.map((ej) => '<li class="mb-4 text-slate-800 leading-relaxed">' + ej + '</li>').join('');
    let competenciasHtml = data.taller.competencias.map((ej) => '<li class="mb-4 text-slate-800 leading-relaxed">' + ej + '</li>').join('');

    return `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; border-bottom: 3px solid #b91c1c; padding-bottom: 15px;">
            <div style="width: 70px; height: 70px; border-radius: 50%; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 20px; color: #991b1b;">IE</div>
            <div style="text-align: center; flex-grow: 1; padding: 0 15px;">
                <h2 style="margin: 0; font-size: 20px; text-transform: uppercase; font-weight: bold; color: #1e293b;">Institución Educativa Rafael Uribe Uribe</h2>
                <h3 style="margin: 5px 0; font-size: 16px; color: #334155;">Área de ${state.subject === 'Matematicas' ? 'Matemáticas' : 'Estadística'} - Grado ${state.grade}</h3>
                <p style="margin: 0; font-size: 14px; color: #64748b;"><strong>${periodName} - Semana ${state.week}</strong></p>
            </div>
            <div style="width: 70px;"></div>
        </div>
        <div style="margin-bottom: 25px; font-size: 14px; line-height: 2; background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <p style="margin: 4px 0;"><strong>Estudiante:</strong> ____________________________________________________ <strong>Fecha:</strong> ___________</p>
            <p style="margin: 4px 0;"><strong>Tema Específico:</strong> ${data.tema}</p>
            <p style="margin: 4px 0;"><strong>Competencia:</strong> ${data.saber}</p>
        </div>
        <div class="mb-8">
            <h4 class="text-base font-extrabold bg-slate-100 text-slate-900 p-3 border-l-4 border-red-700 mb-4 uppercase tracking-wide">PARTE I: Ejercitación y Mecanización</h4>
            <p class="text-xs text-slate-500 mb-4 italic">Resuelve de forma clara y ordenada mostrando cada uno de los pasos algebraicos o numéricos correspondientes.</p>
            <ol class="list-decimal pl-6 text-sm">${practicaHtml}</ol>
        </div>
        <div class="mb-8">
            <h4 class="text-base font-extrabold bg-slate-100 text-slate-900 p-3 border-l-4 border-blue-700 mb-4 uppercase tracking-wide">PARTE II: Evaluación por Competencias y Contexto Local</h4>
            <p class="text-xs text-slate-500 mb-4 italic">Problemas de análisis para argumentar y modelar en el contexto de Medellín y Pruebas Saber.</p>
            <ol class="list-decimal pl-6 text-sm">${competenciasHtml}</ol>
        </div>
        <div class="student-hidden mt-8 p-6 bg-amber-50 border border-amber-300 rounded-xl text-xs text-slate-800">
            <h5 class="font-bold text-amber-900 text-sm mb-2 uppercase">💡 Guía de Orientación y Solución Rápida para el Docente</h5>
            <p><strong>Criterios de Valoración:</strong> En la Parte I verifique que los alumnos no omitan pasos en el despeje ni en las operaciones fraccionarias o signos. En la Parte II, el estudiante debe redactar una conclusión coherente relacionando la respuesta matemática con la situación real del problema.</p>
        </div>
    `;
}

// ==========================================
// SISTEMA DE IA CON GEMINI
// ==========================================
async function callGeminiAPI(promptText) {
    if (!state.apiKey) {
        alert("Para usar el generador inteligente con Inteligencia Artificial, primero debes pegar tu API Key de Gemini en la barra superior morada y darle a Guardar Clave.");
        return null;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${state.apiKey}`;
    const payload = {
        contents: [{ parts: [{ text: promptText }] }],
        systemInstruction: { parts: [{ text: "Actúa como un experto magíster en matemáticas, diseño curricular DUA y construcción de pruebas ICFES Saber en Colombia (específico para Medellín). Devuelve tu respuesta ÚNICAMENTE en HTML semántico listo para insertar (usa <div>, <h4>, <ul>, <ol>, <li>, <p>, <strong> con clases de Tailwind CSS si es necesario). No incluyas etiquetas <html> ni <body>, ni markdown con triple backtick." }] }
    };

    const delays = [1000, 2000, 4000, 8000, 16000];
    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
                return text.replace(/```html/gi, '').replace(/```/g, '').trim();
            }
        } catch (err) {
            if (attempt === 4) {
                alert("Error de red o clave al conectar con la IA de Gemini. Verifica tu API Key y tu conexión.");
                return null;
            }
            await new Promise(r => setTimeout(r, delays[attempt]));
        }
    }
    return null;
}

async function handleGenerateAIPlan() {
    const btn = document.getElementById('btn-ia-plan');
    btn.innerHTML = '<span class="spinner mr-2"></span> Redactando Clase...';
    btn.disabled = true;

    const curr = mallaCurricular[state.subject]?.[state.grade] || mallaCurricular['Matematicas']['Undécimo'];
    const tema = curr[state.period.toString()]?.semanas?.[state.week - 1] || 'Tema institucional';
    const prompt = `Genera un plan de clase explícito y magistral para la Institución Educativa Rafael Uribe Uribe (Medellín). 
    Grado: ${state.grade}°, Asignatura: ${state.subject}, Periodo: ${state.period}, Semana: ${state.week}, Tema: "${tema}". 
    Estructuras requeridas (con formato HTML elegante y profesional):
    1. Título principal (h1) y tiempo estimado.
    2. Sección DUA: Cita textual de educadua.es y aplicación en el tablero con colores y material concreto.
    3. Exploración Lúdica: Un reto inicial chispeante contextualizado en lugares de Medellín (Metro, comunas, economía local).
    4. Estructuración Teórica: Teoría clara, fórmulas algebraicas/estadísticas en cajas destacadas y un EJEMPLO RESUELTO paso a paso con números reales.
    5. Ejercitación: Trabajo grupal colaborativo y monitores pares.
    6. Cierre: Evaluación formativa y mini-proyecto barrial.`;

    const res = await callGeminiAPI(prompt);
    if (res) {
        state.aiCustomPlan = res;
        updateUI();
    }
    if (btn) {
        btn.innerHTML = '<i data-lucide="sparkles" class="w-4 h-4 text-yellow-300 mr-2"></i> IA Gemini';
        btn.disabled = false;
    }
    lucide.createIcons();
}

async function triggerModalAIGeneration() {
    const btn = document.getElementById('ai-generator-btn');
    const printContent = document.getElementById('print-content');

    if (!state.apiKey) {
        alert("Por favor introduce y guarda tu API Key de Gemini en el panel superior.");
        return;
    }

    btn.innerHTML = '<span class="spinner" style="width:14px;height:14px;border-width:2px;border-left-color:#3b0764;border-color:rgba(0,0,0,0.1);"></span> Creando con IA...';
    btn.disabled = true;
    printContent.style.opacity = '0.5';

    const curr = mallaCurricular[state.subject]?.[state.grade] || mallaCurricular['Matematicas']['Undécimo'];
    const tema = curr[state.period.toString()]?.semanas?.[state.week - 1] || 'Evaluación General';
    const periodName = periodConfig.find(p => p.id === state.period).name;

    let prompt = "";
    if (state.currentModalType === 'taller') {
        prompt = `Crea un Taller Académico ÚNICO e INÉDITO para imprimir, de la Institución Educativa Rafael Uribe Uribe.
        Asignatura: ${state.subject}, Grado: ${state.grade}°, Periodo: ${periodName}, Semana: ${state.week}, Tema Central: "${tema}".
        El HTML devuelto debe contener:
        1. Encabezado institucional elegante y recuadros de Estudiante y Fecha.
        2. PARTE I: Ejercitación (5 ejercicios numéricos/algebraicos reales y variados del tema con instrucciones claras).
        3. PARTE II: Evaluación por Competencias (3 problemas desafiantes contextualizados en situaciones reales de Medellín, como el Metro, comercio en el Centro o diseño urbano).
        4. SOLUCIONARIO DOCENTE: Al final del documento, dentro de un div con clase "student-hidden bg-amber-50 p-6 border border-amber-300 rounded-xl mt-8", escribe las respuestas exactas y el procedimiento paso a paso de TODOS los 8 ejercicios para que el profesor tenga la llave de corrección.`;
    } else {
        let titleType = "Examen de Seguimiento 1";
        if (state.currentModalType === 'exam2') titleType = "Examen de Seguimiento 2";
        if (state.currentModalType === 'exam3') titleType = "Examen Final Tipo Saber 11";

        const allWeeks = curr[state.period.toString()].semanas.join(', ');

        prompt = `Crea una PRUEBA DE EVALUACIÓN TIPO ICFES SABER 100% nueva y rigurosa para la Institución Educativa Rafael Uribe Uribe de Medellín.
        Asignatura: ${state.subject}, Grado: ${state.grade}°, Evaluación: ${titleType}.
        Temas del periodo: [${allWeeks}].
        El HTML debe contener:
        1. Encabezado oficial del colegio, título de la prueba y recuadros de datos del estudiante.
        2. SECCIÓN A: 10 Preguntas inéditas de Selección Múltiple con Única Respuesta (A, B, C, D) con problemas numéricos y contextuales de Medellín. 
           - Cada pregunta DEBE tener un div superior con clase "student-hidden exam-meta bg-slate-50 p-2 text-xs border rounded mb-2" indicando Competencia (Interpretación, Formulación o Argumentación), Proceso y Nivel Bloom.
           - OBLigatorio: La opción correcta debe llevar la clase "student-hidden-correct correct font-bold bg-green-50 text-green-800 p-1 rounded".
           - Debajo de cada pregunta añade un div con clase "student-hidden justification-box bg-blue-50 border-l-4 border-blue-500 p-3 mt-2 text-xs" con la respuesta correcta y la justificación pedagógica de por qué es la correcta y el error de los distractores.
        3. SECCIÓN B: 2 Problemas abiertos de argumentación con recuadro punteado para que el alumno resuelva a mano, y debajo su rúbrica para el docente dentro de un div con clase "student-hidden".
        4. TABLA DE ESPECIFICACIONES DOCENTE al final dentro de un div con clase "student-hidden mt-8".`;
    }

    const generatedHtml = await callGeminiAPI(prompt);

    printContent.style.opacity = '1';
    btn.innerHTML = '<i data-lucide="sparkles" class="w-4 h-4 text-indigo-950"></i> ✨ Generar Nuevo con IA Gemini';
    btn.disabled = false;

    if (generatedHtml) {
        printContent.innerHTML = generatedHtml;
        document.getElementById('native-print-view').innerHTML = generatedHtml;
        const els = document.querySelectorAll('.student-hidden');
        const correctEls = document.querySelectorAll('.student-hidden-correct');
        if (state.isStudentVersion) {
            els.forEach(el => el.style.display = 'none');
            correctEls.forEach(el => { el.style.backgroundColor = 'transparent'; el.style.borderColor = 'transparent'; el.style.color = 'inherit'; });
        }
        lucide.createIcons();
    }
}

// ==========================================
// MOTORES CURRICULARES ESTÁNDAR (OFFLINE)
// ==========================================
function getExplicitKnowledge(tema, subject) {
    const t = tema.toLowerCase();
    if (subject === 'Matematicas') {
        if (t.includes('ecuacion') || t.includes('ecuación') || t.includes('inecuacion')) {
            return {
                teoria: '<p>Una <strong>ecuación</strong> es una igualdad matemática donde existe al menos una incógnita (letra). El objetivo es "despejar" esa letra para encontrar su valor numérico.</p>',
                reglas: '<ul><li><strong>Regla de Transposición:</strong> Lo que está sumando pasa a restar. Lo que multiplica pasa a dividir (sin cambiar su propio signo).</li><li><strong>Jerarquía para despejar:</strong> 1. Destruir paréntesis. 2. Eliminar denominadores. 3. Agrupar las \'x\' a un lado y los números al otro. 4. Reducir términos semejantes. 5. Despejar la incógnita.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Resolver 3x + 5 = x - 7</h6><ol class="list-decimal ml-5 space-y-2"><li>Agrupamos las \'x\' a la izquierda: <br> <span class="math-formula">3x - x = -7 - 5</span></li><li>Reducimos términos semejantes: <br> <span class="math-formula">2x = -12</span></li><li>Despejamos la x: <br> <span class="math-formula">x = -12 / 2</span></li><li><strong>Resultado final:</strong> <span class="math-formula">x = -6</span></li></ol>'
            };
        } else if (t.includes('fraccion') || t.includes('racional') || t.includes('decimal')) {
            return {
                teoria: '<p>Las <strong>fracciones (Racionales)</strong> representan partes de un todo. El <em>numerador</em> indica las partes que se toman, y el <em>denominador</em> en cuántas partes iguales se dividió el entero.</p>',
                reglas: '<ul><li><strong>Suma/Resta Heterogéneas:</strong> Obligatorio hallar el Mínimo Común Múltiplo (MCM) de los denominadores.</li><li><strong>Multiplicación:</strong> Se realiza de forma directa (numerador por numerador).</li><li><strong>División:</strong> Se multiplica en cruz, o se invierte la segunda fracción y se multiplica directo.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Sumar 1/2 + 1/3</h6><ol class="list-decimal ml-5 space-y-2"><li>Hallamos el MCM de 2 y 3, que es <strong>6</strong>.</li><li>Amplificamos las fracciones: <br> <span class="math-formula">3/6 + 2/6</span></li><li>Como ya son homogéneas, sumamos los numeradores: <br> <span class="math-formula">3 + 2 = 5</span></li><li><strong>Resultado final:</strong> <span class="math-formula">5/6</span></li></ol>'
            };
        } else if (t.includes('polinomio') || t.includes('algebra') || t.includes('término') || t.includes('factoriza')) {
            return {
                teoria: '<p>El <strong>Álgebra</strong> generaliza cantidades usando letras. Un <em>Término</em> se compone de un Signo, Coeficiente y Parte Literal.</p>',
                reglas: '<ul><li><strong>Términos Semejantes:</strong> Tienen exactamente las mismas letras y los mismos exponentes.</li><li><strong>Leyes de Exponentes:</strong> Al multiplicar bases iguales, se suman los exponentes: x² · x³ = x⁵.</li><li><strong>Factor Común:</strong> Se busca el MCD de los coeficientes y la letra que se repite con el MENOR exponente.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Reducir 3x² + 5x - x² + 2x</h6><ol class="list-decimal ml-5 space-y-2"><li>Agrupamos los que tienen x²: <br> <span class="math-formula">(3 - 1)x² = 2x²</span></li><li>Agrupamos los que tienen x: <br> <span class="math-formula">(5 + 2)x = 7x</span></li><li><strong>Resultado final:</strong> <span class="math-formula">2x² + 7x</span></li></ol>'
            };
        } else if (t.includes('pitágoras') || t.includes('trigonom') || t.includes('triángulo') || t.includes('geometría')) {
            return {
                teoria: '<p>La <strong>Trigonometría y Geometría</strong> estudian las relaciones entre lados y ángulos de un triángulo y otras figuras.</p>',
                reglas: '<ul><li><strong>Teorema de Pitágoras:</strong> En todo triángulo rectángulo, c² = a² + b².</li><li><strong>SOH-CAH-TOA:</strong> Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Hallar la hipotenusa si los catetos miden 3 y 4</h6><ol class="list-decimal ml-5 space-y-2"><li>Aplicamos Pitágoras: <span class="math-formula">h² = 3² + 4² = 9 + 16 = 25</span></li><li>Sacamos raíz cuadrada: <strong>Resultado: h = 5</strong></li></ol>'
            };
        } else if (t.includes('límite') || t.includes('derivada') || t.includes('cálculo')) {
            return {
                teoria: '<p>El <strong>Cálculo</strong> estudia cómo cambian las cosas. El Límite nos dice a qué valor se acerca una función. La Derivada nos da la velocidad exacta de ese cambio en un instante.</p>',
                reglas: '<ul><li><strong>Límites:</strong> Se evalúa el número directo. Si da 0/0, se factoriza.</li><li><strong>Derivada de Potencia:</strong> f(x) = x^n implica f\'(x) = n · x^(n-1).</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Derivar f(x) = 3x⁴ - 2x² + 5</h6><ol class="list-decimal ml-5 space-y-2"><li>Derivamos cada término usando la regla de potencia.</li><li><strong>Resultado final:</strong> <span class="math-formula">f\'(x) = 12x³ - 4x</span></li></ol>'
            };
        } else {
            return {
                teoria: '<p>Los conceptos de <strong>' + tema + '</strong> forman parte de la estructura base del pensamiento matemático.</p>',
                reglas: '<ul><li>Identificar qué datos nos entrega el problema (Variables conocidas) y qué se nos pide encontrar (Incógnitas).</li><li>Aplicar las propiedades matemáticas respetando la jerarquía de operaciones.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo de Análisis</h6><p>El docente modelará en el tablero cómo la variable se relaciona con el entorno, siguiendo los pasos ordenadamente sin omitir signos ni unidades de medida.</p>'
            };
        }
    } else {
        if (t.includes('probabilidad') || t.includes('laplace') || t.includes('azar')) {
            return {
                teoria: '<p>La <strong>Probabilidad</strong> mide matemáticamente qué tan posible es que ocurra un evento. El <em>Espacio Muestral (S)</em> es el conjunto de TODOS los resultados posibles.</p>',
                reglas: '<ul><li><strong>Regla de Laplace:</strong> P = (Casos a favor) / (Casos totales).</li><li>El resultado siempre da entre 0 (imposible) y 1 (seguro). Se multiplica por 100 para darlo en porcentaje.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Lanzar un dado normal. ¿Probabilidad de sacar par?</h6><ol class="list-decimal ml-5 space-y-2"><li>Espacio muestral: {1, 2, 3, 4, 5, 6} -> Total: <strong>6</strong>.</li><li>Favorables (pares): {2, 4, 6} -> Favorables: <strong>3</strong>.</li><li>Laplace: <span class="math-formula">P = 3/6 = 0.5 = 50%</span></li></ol>'
            };
        } else if (t.includes('tendencia') || t.includes('media') || t.includes('moda') || t.includes('mediana')) {
            return {
                teoria: '<p>La <strong>Estadística Descriptiva</strong> agrupa datos y busca sus centros de gravedad para sacar conclusiones rápidas.</p>',
                reglas: '<ul><li><strong>Media (Promedio):</strong> Sumar todo y dividir por el total de datos.</li><li><strong>Mediana:</strong> El dato del centro después de ordenarlos de menor a mayor.</li><li><strong>Moda:</strong> El dato que más veces se repite.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Ejemplo Resuelto: Edades: 14, 15, 14, 16, 17</h6><ol class="list-decimal ml-5 space-y-2"><li><strong>Media:</strong> (14+15+14+16+17) / 5 = 76 / 5 = 15.2 años.</li><li><strong>Mediana:</strong> Ordenados: 14, 14, <strong>15</strong>, 16, 17 -> Mediana = <strong>15</strong>.</li><li><strong>Moda:</strong> El que más se repite es <strong>14</strong>.</li></ol>'
            };
        } else {
            return {
                teoria: '<p>La <strong>Estadística</strong> de ' + tema + ' permite organizar volúmenes de datos para tomar decisiones informadas sin sesgos.</p>',
                reglas: '<ul><li>Clasificar variables: Cualitativas (Cualidades) o Cuantitativas (Números).</li><li>Elegir el gráfico correcto según el objetivo del estudio.</li></ul>',
                ejemplo: '<h6 class="font-bold text-green-800 uppercase mb-2">Análisis Estadístico en Tablero</h6><p>En clase se toma un conjunto de datos reales del salón, se tabulan y se aplica el concepto de ' + tema + '.</p>'
            };
        }
    }
}

function generateClassDocument(temaSemana, asignatura, saber) {
    const duaPrinciples = [
        {
            titulo: "Principio I: Proporcionar múltiples formas de Representación",
            cita: "«El aprendizaje es más efectivo cuando la información se presenta en múltiples formatos.» (educadua.es)",
            aplicacion: `Para garantizar este principio en el tema de **${temaSemana}**, la información no será exclusivamente verbal. Se presentarán **infografías dinámicas en el tablero** usando los colores institucionales para diferenciar variables de constantes. Además, se sugerirá el uso de material concreto o software (como GeoGebra/Excel).`
        },
        {
            titulo: "Principio II: Proporcionar múltiples formas de Acción y Expresión",
            cita: "«No hay un medio de expresión óptimo para todos los estudiantes; proporcionar opciones es esencial.» (educadua.es)",
            aplicacion: `Durante el desarrollo de **${temaSemana}**, los estudiantes tendrán la oportunidad de demostrar su apropiación del tema resolviendo la guía escrita, participando en la modelación oral en el tablero, o construyendo representaciones mediante analogías.`
        },
        {
            titulo: "Principio III: Proporcionar múltiples formas de Implicación",
            cita: "«El afecto y la motivación representan el elemento crucial para el aprendizaje.» (educadua.es)",
            aplicacion: `Fomentaremos la motivación intrínseca conectando la teoría de **${temaSemana}** directamente con sus vidas cotidianas en los barrios de Medellín. Estableceremos dinámicas de **trabajo colaborativo con roles asignados**.`
        }
    ];
    const randomDua = duaPrinciples[Math.floor(Math.random() * duaPrinciples.length)];
    const horasTexto = asignatura === 'Matematicas' ? 'Tiempo Estimado: 4 horas semanales' : 'Tiempo Estimado: 1 hora semanal';
    const explicitTheory = getExplicitKnowledge(temaSemana, asignatura);

    const exploracionHooks = [
        `¡Hola a todos! Para arrancar con toda la energía, les tengo un **acertijo visual** en el tablero que parece magia, pero en realidad es pura lógica relacionada con **${temaSemana}**. Nos vamos a agrupar en parejas por 5 minutos para observarlo. ¿Se han fijado cómo la estructura del *Metrocable* o los cálculos del Metro esconden patrones idénticos? Hoy vamos a descubrir exactamente cómo funciona esto en la vida real.`,
        `¡Pilas pues! Hoy no vamos a empezar copiando fórmulas aburridas. Vamos a arrancar viendo un caso de infraestructura real en Medellín (ej. el diseño de escenarios en el Atanasio Girardot o el control de tráfico en Las Palmas). Haremos una lluvia de ideas rápida: ¿Cómo creen que los ingenieros resolvieron ese problema usando **${temaSemana}**? Quiero escuchar sus hipótesis más creativas antes de ver la teoría real.`,
        `¡Buenos días! Vamos a despertar la mente con un **"Reto Relámpago"**. Les voy a dar un dato curioso sobre nuestra ciudad que a simple vista parece extraño, pero que el tema de **${temaSemana}** nos va a aclarar por completo. El objetivo de hoy será comprobar quién tenía la razón y demostrarlo con números.`
    ];
    const randomHook = exploracionHooks[Math.floor(Math.random() * exploracionHooks.length)];

    return `
        <div class="lesson-plan fade-in border-t-8 border-yellow-500">
            <h1 class="text-3xl font-black text-slate-800 border-b border-slate-200 pb-3 mb-4">Plan de Clase: ${temaSemana}</h1>
            <div class="inline-block bg-slate-100 text-slate-600 font-bold px-3 py-1 rounded-full text-sm mb-6">${horasTexto}</div>

            <h2 class="text-xl font-bold text-red-700 mb-2 mt-6 flex items-center gap-2"><i data-lucide="accessibility" class="w-5 h-5"></i> 1. DUA (Diseño Universal para el Aprendizaje)</h2>
            <h3 class="text-lg font-bold text-blue-700 mb-2">${randomDua.titulo}</h3>
            <blockquote class="border-l-4 border-blue-500 bg-blue-50 p-4 italic text-blue-900 mb-4 rounded-r">${randomDua.cita}</blockquote>
            <p class="text-slate-700 mb-6">${randomDua.aplicacion.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>

            <h2 class="text-xl font-bold text-red-700 mb-2 mt-6 flex items-center gap-2"><i data-lucide="compass" class="w-5 h-5"></i> 2. EXPLORACIÓN</h2>
            <p class="text-slate-700 mb-4 leading-relaxed">${randomHook.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</p>
            <ul class="list-disc ml-6 text-slate-700 mb-6">
                <li><strong>Objetivo Lúdico:</strong> Despertar la curiosidad demostrando que la matemática/estadística tiene aplicaciones reales en el contexto local.</li>
            </ul>

            <h2 class="text-xl font-bold text-red-700 mb-2 mt-6 flex items-center gap-2"><i data-lucide="database" class="w-5 h-5"></i> 3. ESTRUCTURACIÓN TEÓRICA</h2>
            <p class="text-slate-700 mb-4">Es el momento de asentar la teoría formal en el tablero, enfocándonos directamente en el aprendizaje priorizado: <em>"${saber}"</em>.</p>
            
            <div class="bg-slate-50 border border-slate-300 border-l-4 border-l-slate-800 p-6 rounded-lg mb-6 shadow-inner">
                ${explicitTheory.teoria}
                <h4 class="font-bold text-slate-800 mt-5 mb-3 uppercase tracking-wide">Reglas y Fórmulas Clave</h4>
                ${explicitTheory.reglas}
            </div>

            <div class="bg-green-50 border border-green-200 border-l-4 border-l-green-500 p-6 rounded-lg mb-6">
                ${explicitTheory.ejemplo}
            </div>

            <h2 class="text-xl font-bold text-red-700 mb-2 mt-6 flex items-center gap-2"><i data-lucide="users" class="w-5 h-5"></i> 4. EJERCITACIÓN</h2>
            <p class="text-slate-700 mb-3">¡A Camellar! Se entregarán las guías impresas del Taller Semanal (Parte I: Ejercitación). Los estudiantes se organizarán en <strong>grupos de 3 o 4 integrantes</strong> para resolver los ejercicios guiados por el docente y monitores pares.</p>

            <h2 class="text-xl font-bold text-red-700 mb-2 mt-6 flex items-center gap-2"><i data-lucide="target" class="w-5 h-5"></i> 5. CIERRE</h2>
            <p class="text-slate-700 mb-3">Para concluir, la ruleta seleccionará al azar a un estudiante para que socialice en el tablero un problema de la <strong>Parte II (Competencias y Contexto)</strong>.</p>
            <p class="text-slate-700 mb-6"><strong>Tarea de Proyecto:</strong> Deberán buscar un ejemplo real de la vida cotidiana de Medellín donde se aplique lo aprendido hoy sobre <strong>${temaSemana}</strong>.</p>
        </div>
    `;
}

function generateExercises(temaEspecifico, asignatura) {
    let ejercicios = [
        'Resuelve paso a paso de forma analítica el algoritmo matemático principal de ' + temaEspecifico + '.',
        'Aplica las propiedades algebraicas y aritméticas para simplificar y verificar la expresión del ejercicio 2.',
        'Despeja la incógnita solicitada en el modelo numérico planteado en la guía de trabajo.',
        'Construye la representación gráfica asociada en el plano cartesiano o mediante tablas rotuladas con precisión.',
        'Comprueba la validez de tu respuesta aplicando la operación inversa o sustitución directa del resultado.'
    ];
    let competencias = [
        '(Modelación Urbana) En un proyecto de mejora de transporte o infraestructura en Medellín, se requiere modelar un escenario de costos/tiempos aplicando ' + temaEspecifico + '. Plantea la ecuación o tabla, resuelve y concluye.',
        'Analiza el siguiente procedimiento erróneo de un compañero sobre ' + temaEspecifico + ', identifica en qué paso se equivocó en un signo o fórmula, y redacta la corrección justificada.',
        'Pregunta Tipo Pruebas Saber: Lee la situación contextualizada de tu libro o guía sobre ' + temaEspecifico + ' y argumenta por qué tres de las cuatro opciones deben ser descartadas matemáticamente.'
    ];
    return { practica: ejercicios, competencias: competencias };
}

function getContent(subject, grade, period, week) {
    const curr = mallaCurricular[subject]?.[grade] || mallaCurricular['Matematicas']['Undécimo'];
    const periodoIndex = period.toString();
    const dba = curr[periodoIndex]?.dba || 'DBA asociado al aprendizaje priorizado.';
    const saber = curr[periodoIndex]?.saber || 'Competencias varias.';
    const pensamiento = curr[periodoIndex]?.pensamiento || 'Matemáticas generales.';
    const semanasList = curr[periodoIndex]?.semanas || ['Tema general'];
    let temaSemana = semanasList[week - 1] || 'Evaluación y Retroalimentación';

    let planClaseHTML = generateClassDocument(temaSemana, subject, saber);
    let taller = generateExercises(temaSemana, subject);

    return {
        tema: temaSemana, dba: dba, saber: saber, pensamiento: pensamiento, planClaseHTML: planClaseHTML,
        taller: {
            titulo: 'Taller Formativo Sem. ' + week + ': ' + temaSemana,
            practica: taller.practica, competencias: taller.competencias
        }
    };
}

function generateICFESQuestion(topic, difficultyLevel, index, subject) {
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 8) + 2;
    const n3 = n1 * 3 + n2;
    let compIndex = difficultyLevel === 'Bajo' ? 0 : (difficultyLevel === 'Medio' ? 1 : 2);
    const comp = examMetadata.competencias[compIndex];
    const proc = examMetadata.procesos[Math.floor(Math.random() * examMetadata.procesos.length)];
    const bloomVal = examMetadata.bloom[difficultyLevel][Math.floor(Math.random() * 2)];

    let question = 'Para el tema de <strong>' + topic + '</strong>, un estudiante en Medellín evalúa el modelo $M(x) = ' + n1 + 'x + ' + n2 + '$. Si el resultado debe ser igual a ' + n3 + ', ¿cuál es el valor exacto que satisface la condición?';
    let ans = (n3 - n2) / n1;
    let options = [
        { text: 'El valor de x es ' + ans + ', ya que cumple la relación del modelo en la igualdad.', correct: true },
        { text: 'El valor de x es ' + (ans + 2) + ', porque al sumar los coeficientes se obtiene el total.', correct: false },
        { text: 'El valor de x es ' + (ans * n1) + ', resultado de multiplicar directamente la pendiente.', correct: false },
        { text: 'El valor no es calculable ya que la variable decrece en el dominio de los racionales.', correct: false }
    ];
    let justification = 'Al igualar ' + n1 + 'x + ' + n2 + ' = ' + n3 + ', restamos ' + n2 + ' en ambos lados obteniendo ' + n1 + 'x = ' + (n3 - n2) + ', y luego dividimos entre ' + n1 + ', arrojando x = ' + ans + '.';

    return { question, options, comp, proc, bloomVal, topic, justification };
}

function generateExpertExam(subject, grade, period, examType) {
    const dataP = mallaCurricular[subject][grade][period];
    const allWeeks = dataP.semanas;
    let endWeek = examType === 1 ? Math.floor(allWeeks.length * 0.35) : (examType === 2 ? Math.floor(allWeeks.length * 0.70) : allWeeks.length);
    endWeek = Math.max(2, endWeek);
    let titleType = examType === 1 ? "Seguimiento 1 (35% del periodo)" : (examType === 2 ? "Seguimiento 2 (70% del periodo)" : "Examen Final (100% Acumulativo)");

    const coveredTopics = allWeeks.slice(0, endWeek);
    let questionsHTML = '';
    let tableSpecsRows = '';

    for (let i = 0; i < 15; i++) {
        let diff = i < 6 ? 'Bajo' : (i < 12 ? 'Medio' : 'Alto');
        let randomTopic = coveredTopics[i % coveredTopics.length];
        let qData = generateICFESQuestion(randomTopic, diff, i, subject);

        let shuffledOptions = qData.options.map(value => ({ value, sort: Math.random() })).sort((a, b) => a.sort - b.sort).map(({ value }) => value);
        let correctLetter = 'A';
        shuffledOptions.forEach((opt, idx) => { if (opt.correct) correctLetter = String.fromCharCode(65 + idx); });

        questionsHTML += `
            <div class="exam-question">
                <div class="student-hidden exam-meta">
                    <div><strong>Competencia:</strong> ${qData.comp}</div><div><strong>Proceso:</strong> ${qData.proc}</div>
                    <div><strong>Nivel:</strong> ${diff} (${qData.bloomVal})</div><div><strong>Tema:</strong> ${qData.topic}</div>
                </div>
                <p class="font-bold text-gray-800">Pregunta ${i + 1}.</p>
                <p class="text-gray-700 mt-2 text-[15px] leading-relaxed">${qData.question}</p>
                <ul class="exam-options text-gray-700">
                    <li class="${shuffledOptions[0].correct ? 'student-hidden-correct correct' : ''}"><strong>A.</strong> ${shuffledOptions[0].text}</li>
                    <li class="${shuffledOptions[1].correct ? 'student-hidden-correct correct' : ''}"><strong>B.</strong> ${shuffledOptions[1].text}</li>
                    <li class="${shuffledOptions[2].correct ? 'student-hidden-correct correct' : ''}"><strong>C.</strong> ${shuffledOptions[2].text}</li>
                    <li class="${shuffledOptions[3].correct ? 'student-hidden-correct correct' : ''}"><strong>D.</strong> ${shuffledOptions[3].text}</li>
                </ul>
                <div class="student-hidden justification-box"><strong>Respuesta Correcta: ${correctLetter}</strong><br><em>Justificación:</em> ${qData.justification}</div>
            </div>`;
        tableSpecsRows += `<tr><td>${i + 1}</td><td>${qData.topic}</td><td>${qData.comp}</td><td>${qData.proc}</td><td>${qData.bloomVal}</td><td>${diff}</td><td>${correctLetter}</td></tr>`;
    }

    questionsHTML += '<h4 class="font-bold border-b-2 border-gray-300 pb-2 mb-6 mt-8" style="font-size: 1.2rem; color: #1e293b;">SECCIÓN B: RESOLUCIÓN DE PROBLEMAS Y ARGUMENTACIÓN</h4>';
    for (let i = 15; i < 17; i++) {
        let randomTopic = coveredTopics[i % coveredTopics.length];
        questionsHTML += `
            <div class="exam-question">
                <div class="student-hidden exam-meta"><div><strong>Competencia:</strong> Argumentación</div><div><strong>Tema:</strong> ${randomTopic}</div></div>
                <p class="font-bold text-gray-800">Pregunta ${i + 1}. (Problema de Desarrollo)</p>
                <p class="text-gray-700 mt-2">En una obra de ingeniería en la ciudad de Medellín o un proyecto comunitario, se requiere modelar y solucionar una situación aplicando el concepto de <strong>${randomTopic}</strong>. Escribe el procedimiento algebraico completo, realiza la representación en el plano/tabla y justifica tu respuesta en un párrafo corto.</p>
                <div style="height: 180px; border: 1px dashed #cbd5e1; margin-top: 15px; padding: 10px; color: #94a3b8; font-style: italic;">Espacio exclusivo para el procedimiento del estudiante...</div>
            </div>`;
        tableSpecsRows += `<tr><td>${i + 1}</td><td>${randomTopic}</td><td>Argumentación</td><td>Resolución</td><td>Evaluar/Crear</td><td>Alto</td><td>Abierta</td></tr>`;
    }

    return `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; border-bottom: 3px solid #b91c1c; padding-bottom: 15px;">
            <div style="width: 70px; height: 70px; border-radius: 50%; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 20px; color: #991b1b;">IE</div>
            <div style="text-align: center; flex-grow: 1; padding: 0 15px;">
                <h2 style="margin: 0; font-size: 20px; text-transform: uppercase; font-weight: bold; color: #1e293b;">Institución Educativa Rafael Uribe Uribe</h2>
                <h3 style="margin: 5px 0; font-size: 16px; color: #334155;">Área de ${subject === 'Matematicas' ? 'Matemáticas' : 'Estadística'} - Grado ${grade}</h3>
                <p style="margin: 0; font-size: 14px; color: #64748b;"><strong>${periodConfig.find(p => p.id === period).name} - ${titleType}</strong></p>
            </div>
            <div style="width: 70px;"></div>
        </div>
        <div style="margin-bottom: 25px; font-size: 14px; line-height: 2; border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; background: #f8fafc;">
            <p style="margin: 5px 0;"><strong>Nombre del Estudiante:</strong> ____________________________________________________ <strong>Fecha:</strong> ___________</p>
            <p style="margin: 5px 0;"><strong>Semanas Evaluadas:</strong> De Semana 1 a Semana ${endWeek}. (Prueba con reactivos aleatorizados)</p>
        </div>
        <h4 class="font-bold border-b-2 border-gray-300 pb-2 mb-6 mt-6" style="font-size: 1.2rem; color: #1e293b;">SECCIÓN A: SELECCIÓN MÚLTIPLE (Tipo ICFES)</h4>
        ${questionsHTML}
        <div class="student-hidden mt-8 page-break">
            <h4 class="font-bold border-b-2 border-red-800 pb-2 mb-4" style="font-size: 1.2rem; color: #991b1b;">ANEXO DOCENTE: TABLA DE ESPECIFICACIONES Y RESPUESTAS</h4>
            <table class="table-specs"><thead><tr><th>P.</th><th>Tema</th><th>Competencia</th><th>Proceso</th><th>Nivel Bloom</th><th>Dificultad</th><th>Respuesta</th></tr></thead><tbody>${tableSpecsRows}</tbody></table>
        </div>
    `;
}

// ==========================================
// CONTROLADORES DE RENDERIZADO DE VISTAS
// ==========================================
function updateUI() {
    const currentPeriodObj = periodConfig.find(p => p.id === state.period);
    const data = getContent(state.subject, state.grade, state.period, state.week);

    const container = document.getElementById('dynamic-view-container');
    const tabSemanal = document.getElementById('tab-semanal');
    const tabPeriodo = document.getElementById('tab-periodo');
    const tabEvaluaciones = document.getElementById('tab-evaluaciones');

    const inactiveClass = "px-6 py-3 font-bold rounded-t-lg transition-colors flex items-center gap-2 whitespace-nowrap bg-slate-200 text-slate-500 hover:bg-slate-300";
    const activeClass = "px-6 py-3 font-bold rounded-t-lg transition-colors flex items-center gap-2 whitespace-nowrap bg-blue-700 text-white";

    tabSemanal.className = inactiveClass;
    tabPeriodo.className = inactiveClass;
    tabEvaluaciones.className = inactiveClass;

    if (state.viewMode === 'semanal') {
        tabSemanal.className = activeClass;
        container.innerHTML = renderSemanal(data, currentPeriodObj);
        document.getElementById('week-select').addEventListener('change', (e) => {
            state.week = parseInt(e.target.value);
            state.aiCustomPlan = '';
            updateUI();
        });
    } else if (state.viewMode === 'periodo') {
        tabPeriodo.className = activeClass;
        container.innerHTML = renderPeriodo(data, currentPeriodObj);
    } else {
        tabEvaluaciones.className = activeClass;
        container.innerHTML = renderEvaluaciones(currentPeriodObj);
    }

    lucide.createIcons();
}

function renderSemanal(data, currentPeriodObj) {
    const weeksList = mallaCurricular[state.subject]?.[state.grade]?.[state.period.toString()]?.semanas || [];
    let weekOptions = '';
    for (let i = 1; i <= currentPeriodObj.weeks; i++) {
        let temaCorto = weeksList[i - 1] || 'Evaluación';
        weekOptions += '<option value="' + i + '" ' + (i === state.week ? 'selected' : '') + '>Semana ' + i + ': ' + temaCorto + '</option>';
    }
    const subjColor = state.subject === 'Matematicas' ? 'red' : 'indigo';

    return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
            <div class="lg:col-span-2 space-y-8">
                <div class="bg-white p-5 rounded-2xl shadow-md border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-4 border-l-8 border-yellow-500">
                    <label class="text-sm font-extrabold text-slate-600 uppercase tracking-wide whitespace-nowrap">Planeador Semana:</label>
                    <select id="week-select" class="w-full md:w-auto flex-1 p-3 bg-yellow-50 border border-yellow-300 text-yellow-900 rounded-lg font-bold outline-none cursor-pointer">
                        ${weekOptions}
                    </select>
                    <button id="btn-ia-plan" onclick="handleGenerateAIPlan()" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-3 rounded-lg flex items-center gap-2 whitespace-nowrap transition shadow">
                        <i data-lucide="sparkles" class="w-4 h-4 text-yellow-300"></i> IA Gemini
                    </button>
                </div>
                
                ${state.aiCustomPlan ? `
                    <div class="lesson-plan fade-in border-t-8 border-indigo-500">
                        <div class="flex justify-between items-center mb-6 border-b pb-4 border-slate-200">
                            <h3 class="text-lg font-bold text-indigo-800 flex items-center gap-2"><i data-lucide="sparkles" class="w-5 h-5"></i> Plan de Clase Generado por IA Gemini</h3>
                            <button onclick="state.aiCustomPlan=''; updateUI();" class="text-xs text-red-600 font-bold hover:underline">Volver al Plan Base</button>
                        </div>
                        <div class="ai-content text-slate-700 leading-relaxed">${state.aiCustomPlan}</div>
                    </div>
                ` : data.planClaseHTML}
            </div>

            <div class="space-y-6">
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-6 relative overflow-hidden">
                    <div class="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-bl-lg uppercase tracking-widest shadow-sm">Componentes Institucionales</div>
                    <h2 class="text-lg font-black text-slate-800 mb-4 border-b border-slate-200 pb-2">Directriz del Periodo</h2>
                    <div class="space-y-3">
                        <div><h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">EBC / DBA</h3><p class="text-sm font-semibold text-slate-700">${data.dba}</p></div>
                        <div><h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">Competencia (Saber)</h3><p class="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">${data.saber}</p></div>
                    </div>
                </div>

                <div class="bg-gradient-to-br from-${subjColor}-800 to-${subjColor}-600 p-8 rounded-2xl shadow-xl text-white text-center border-b-8 border-yellow-500 sticky top-6">
                    <i data-lucide="file-text" class="w-16 h-16 mx-auto mb-5 text-yellow-300 drop-shadow-md"></i>
                    <h2 class="text-2xl font-black mb-2 tracking-tight">Taller Semanal</h2>
                    <p class="text-${subjColor}-100 text-sm mb-8 px-2 leading-relaxed font-medium">Ejercicios mecánicos y problemas en contexto listos para entregar.</p>
                    <button onclick="openModal('taller')" class="w-full bg-white text-${subjColor}-800 py-4 rounded-xl font-black hover:bg-yellow-50 transition flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:-translate-y-1 transform">
                        <i data-lucide="eye" class="w-6 h-6"></i> Ver e Imprimir Taller
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderPeriodo(data, currentPeriodObj) {
    const weeksList = mallaCurricular[state.subject]?.[state.grade]?.[state.period.toString()]?.semanas || [];
    let tableRows = '';
    for (let i = 1; i <= currentPeriodObj.weeks; i++) {
        let tema = weeksList[i - 1] || 'Evaluación / Profundización';
        tableRows += `
            <tr class="border-b border-slate-100 hover:bg-blue-50 transition-colors">
                <td class="p-4 font-bold text-blue-800 whitespace-nowrap">Semana ${i}</td>
                <td class="p-4 font-bold text-slate-800 text-lg">${tema}</td>
                <td class="p-4 text-center">
                    <button onclick="gotoWeek(${i})" class="text-xs bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-bold hover:bg-blue-200 transition-colors shadow-sm">Planear</button>
                </td>
            </tr>
        `;
    }
    const subjColor = state.subject === 'Matematicas' ? 'red' : 'indigo';

    return `
        <div class="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-200 animate-in fade-in duration-300">
            <div class="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-6 mb-6 gap-4">
                <div>
                    <h2 class="text-3xl font-black text-slate-800 tracking-tight">Malla Curricular ${state.subject === 'Matematicas' ? 'Matemáticas' : 'Estadística'}</h2>
                    <p class="text-slate-500 mt-2 font-medium">Grado ${state.grade} • ${currentPeriodObj.name} (${currentPeriodObj.weeks} Semanas)</p>
                </div>
                <div class="bg-${subjColor}-50 text-${subjColor}-800 px-5 py-4 rounded-xl font-bold border border-${subjColor}-200 shadow-inner max-w-sm text-center">
                    ${data.pensamiento}
                </div>
            </div>
            <div class="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-100 text-slate-700 text-sm uppercase tracking-wide border-b border-slate-200">
                            <th class="p-5 font-black w-24">Semana</th>
                            <th class="p-5 font-black">Secuencia Temática Priorizada (IE RUU)</th>
                            <th class="p-5 font-black text-center w-32">Acción</th>
                        </tr>
                    </thead>
                    <tbody>${tableRows}</tbody>
                </table>
            </div>
        </div>
    `;
}

function renderEvaluaciones(currentPeriodObj) {
    const subjColor = state.subject === 'Matematicas' ? 'red' : 'indigo';
    return `
        <div class="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-200 animate-in fade-in duration-300">
            <div class="flex items-center gap-3 mb-6 border-b pb-4 border-slate-200">
                <i data-lucide="file-check-2" class="text-emerald-700 w-8 h-8"></i>
                <h2 class="text-2xl font-black text-slate-800 tracking-tight">Sistema de Evaluación - ${currentPeriodObj.name}</h2>
            </div>
            <p class="text-slate-600 mb-8 font-medium">Puedes abrir la versión estándar aleatoria al instante, o pulsar en <strong>"✨ Generar Nuevo con IA Gemini"</strong> dentro del modal para que la Inteligencia Artificial construya un examen 100% inédito en segundos para <strong>${state.subject} - Grado ${state.grade}</strong>.</p>
            
            <div class="grid md:grid-cols-3 gap-6">
                <div class="bg-slate-50 border border-slate-200 p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
                    <i data-lucide="file-badge" class="w-12 h-12 mx-auto mb-4 text-blue-600"></i>
                    <h3 class="font-bold text-lg text-slate-800 mb-2">Seguimiento 1 (Nivel Básico)</h3>
                    <p class="text-sm text-slate-500 mb-6">Evalúa la mecanización y formulación numérica del primer 35% de semanas.</p>
                    <button onclick="openModal('exam1')" class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2">
                        <i data-lucide="eye" class="w-4 h-4"></i> Abrir / Generar IA
                    </button>
                </div>
                
                <div class="bg-slate-50 border border-slate-200 p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
                    <i data-lucide="file-badge" class="w-12 h-12 mx-auto mb-4 text-amber-600"></i>
                    <h3 class="font-bold text-lg text-slate-800 mb-2">Seguimiento 2 (Intermedio)</h3>
                    <p class="text-sm text-slate-500 mb-6">Evalúa la aplicación en contextos de Medellín hasta el 70% del periodo.</p>
                    <button onclick="openModal('exam2')" class="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700 transition flex items-center justify-center gap-2">
                        <i data-lucide="eye" class="w-4 h-4"></i> Abrir / Generar IA
                    </button>
                </div>

                <div class="bg-slate-50 border-2 border-${subjColor}-300 p-6 rounded-xl shadow-md text-center hover:shadow-lg transition relative overflow-hidden">
                    <div class="absolute top-0 right-0 bg-${subjColor}-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg">TIPO SABER 11</div>
                    <i data-lucide="graduation-cap" class="w-12 h-12 mx-auto mb-4 text-${subjColor}-700"></i>
                    <h3 class="font-bold text-lg text-slate-800 mb-2">Examen Final (Avanzado)</h3>
                    <p class="text-sm text-slate-500 mb-6">Prueba tipo ICFES acumulada del 100% con preguntas críticas y argumentación.</p>
                    <button onclick="openModal('exam3')" class="w-full bg-${subjColor}-700 text-white py-3 rounded-lg font-bold hover:bg-${subjColor}-800 transition flex items-center justify-center gap-2">
                        <i data-lucide="eye" class="w-4 h-4"></i> Abrir / Generar IA
                    </button>
                </div>
            </div>
        </div>
    `;
}

window.gotoWeek = function (w) {
    state.week = w;
    state.viewMode = 'semanal';
    updateUI();
};

function setupListeners() {
    document.getElementById('subject-select').addEventListener('change', (e) => {
        state.subject = e.target.value; state.week = 1; state.aiCustomPlan = ''; updateUI();
    });
    document.getElementById('grade-select').addEventListener('change', (e) => {
        state.grade = e.target.value;
        actualizarSelectoresAsignatura();
        state.week = 1; state.aiCustomPlan = ''; updateUI();
    });
    document.getElementById('period-select').addEventListener('change', (e) => {
        state.period = parseInt(e.target.value); state.week = 1; state.aiCustomPlan = ''; updateUI();
    });
    document.getElementById('tab-semanal').addEventListener('click', () => { state.viewMode = 'semanal'; updateUI(); });
    document.getElementById('tab-periodo').addEventListener('click', () => { state.viewMode = 'periodo'; updateUI(); });
    document.getElementById('tab-evaluaciones').addEventListener('click', () => { state.viewMode = 'evaluaciones'; updateUI(); });
}

document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupListeners();
});
