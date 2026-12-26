/* Corre, burbuja · banco de preguntas A1
   Cada pregunta: t (tipo), q (consigna), a (respuesta correcta), o (opciones incorrectas),
   f (frase de corrección: la frase completa). pic = dibujo para «¿Qué es esto?».
   Una sola respuesta correcta por pregunta: revisado en PARA-KHRYSTYNA.md */
window.PREGUNTAS = [
  /* Artículo */
  { t: 'Artículo', q: '___ casa', a: 'la', o: ['el', 'los'], f: 'la casa' },
  { t: 'Artículo', q: '___ libro', a: 'el', o: ['la', 'las'], f: 'el libro' },
  { t: 'Artículo', q: '___ mano', a: 'la', o: ['el', 'los'], f: 'la mano' },
  { t: 'Artículo', q: '___ problema', a: 'el', o: ['la', 'las'], f: 'el problema' },
  { t: 'Artículo', q: '___ ciudad', a: 'la', o: ['el', 'los'], f: 'la ciudad' },
  { t: 'Artículo', q: '___ día', a: 'el', o: ['la', 'las'], f: 'el día' },
  { t: 'Artículo', q: '___ flor', a: 'la', o: ['el', 'los'], f: 'la flor' },
  { t: 'Artículo', q: '___ mapa', a: 'el', o: ['la', 'las'], f: 'el mapa' },
  { t: 'Artículo', q: '___ mesas', a: 'las', o: ['la', 'los'], f: 'las mesas' },
  { t: 'Artículo', q: '___ árboles', a: 'los', o: ['las', 'el'], f: 'los árboles' },
  { t: 'Artículo', q: '___ noche', a: 'la', o: ['el', 'los'], f: 'la noche' },

  /* Ser o estar */
  { t: 'Ser o estar', q: 'Madrid ___ en España.', a: 'está', o: ['es'], f: 'Madrid está en España.' },
  { t: 'Ser o estar', q: 'Hoy ___ lunes.', a: 'es', o: ['está'], f: 'Hoy es lunes.' },
  { t: 'Ser o estar', q: '¿Dónde ___ el baño?', a: 'está', o: ['es'], f: '¿Dónde está el baño?' },
  { t: 'Ser o estar', q: 'Olena ___ ucraniana.', a: 'es', o: ['está'], f: 'Olena es ucraniana.' },
  { t: 'Ser o estar', q: 'Nosotros ___ en clase.', a: 'estamos', o: ['somos'], f: 'Nosotros estamos en clase.' },
  { t: 'Ser o estar', q: 'Petro ___ profesor.', a: 'es', o: ['está'], f: 'Petro es profesor.' },
  { t: 'Ser o estar', q: 'La mesa ___ de madera.', a: 'es', o: ['está'], f: 'La mesa es de madera.' },
  { t: 'Ser o estar', q: 'El libro ___ en la mesa.', a: 'está', o: ['es'], f: 'El libro está en la mesa.' },

  /* Plural */
  { t: 'Plural', q: 'Plural de «lápiz»', a: 'lápices', o: ['lápizes', 'lápizs'], f: 'el lápiz → los lápices' },
  { t: 'Plural', q: 'Plural de «luz»', a: 'luces', o: ['luzes', 'luzs'], f: 'la luz → las luces' },
  { t: 'Plural', q: 'Plural de «ciudad»', a: 'ciudades', o: ['ciudads', 'ciudadas'], f: 'la ciudad → las ciudades' },
  { t: 'Plural', q: 'Plural de «flor»', a: 'flores', o: ['flors', 'florez'], f: 'la flor → las flores' },
  { t: 'Plural', q: 'Plural de «pez»', a: 'peces', o: ['pezes', 'pezs'], f: 'el pez → los peces' },
  { t: 'Plural', q: 'Plural de «tren»', a: 'trenes', o: ['trens', 'trenez'], f: 'el tren → los trenes' },
  { t: 'Plural', q: 'Plural de «mes»', a: 'meses', o: ['mess', 'mesos'], f: 'el mes → los meses' },

  /* ¿Qué es esto? (dibujo) */
  { t: '¿Qué es esto?', pic: 'sol', q: '¿Qué es esto?', a: 'el sol', o: ['la casa', 'el pez'], f: 'Es el sol.' },
  { t: '¿Qué es esto?', pic: 'casa', q: '¿Qué es esto?', a: 'la casa', o: ['el coche', 'el gato'], f: 'Es la casa.' },
  { t: '¿Qué es esto?', pic: 'manzana', q: '¿Qué es esto?', a: 'la manzana', o: ['el sol', 'el coche'], f: 'Es la manzana.' },
  { t: '¿Qué es esto?', pic: 'gato', q: '¿Qué es esto?', a: 'el gato', o: ['el pez', 'la manzana'], f: 'Es el gato.' },
  { t: '¿Qué es esto?', pic: 'coche', q: '¿Qué es esto?', a: 'el coche', o: ['la casa', 'el sol'], f: 'Es el coche.' },
  { t: '¿Qué es esto?', pic: 'pez', q: '¿Qué es esto?', a: 'el pez', o: ['el gato', 'la manzana'], f: 'Es el pez.' },

  /* Presente */
  { t: 'Presente', q: 'Yo ___ español. (hablar)', a: 'hablo', o: ['hablas', 'habla'], f: 'Yo hablo español.' },
  { t: 'Presente', q: 'Tú ___ pan. (comer)', a: 'comes', o: ['como', 'come'], f: 'Tú comes pan.' },
  { t: 'Presente', q: 'Nosotros ___ en Kyiv. (vivir)', a: 'vivimos', o: ['viven', 'vivís'], f: 'Nosotros vivimos en Kyiv.' },
  { t: 'Presente', q: 'Ella ___ dos hermanos. (tener)', a: 'tiene', o: ['tengo', 'tienes'], f: 'Ella tiene dos hermanos.' },
  { t: 'Presente', q: 'Yo ___ al parque. (ir)', a: 'voy', o: ['va', 'vas'], f: 'Yo voy al parque.' },
  { t: 'Presente', q: 'Ellos ___ de Ucrania. (ser)', a: 'son', o: ['es', 'somos'], f: 'Ellos son de Ucrania.' },
  { t: 'Presente', q: 'Tú ___ de Lviv. (ser)', a: 'eres', o: ['es', 'soy'], f: 'Tú eres de Lviv.' },
  { t: 'Presente', q: 'Vosotros ___ español. (hablar)', a: 'habláis', o: ['hablamos', 'hablan'], f: 'Vosotros habláis español.' },
  { t: 'Presente', q: 'Yo ___ la cena. (hacer)', a: 'hago', o: ['hace', 'haces'], f: 'Yo hago la cena.' },
  { t: 'Presente', q: 'Él ___ un café. (querer)', a: 'quiere', o: ['quiero', 'quieres'], f: 'Él quiere un café.' },
  { t: 'Presente', q: 'Nosotros ___ música. (escuchar)', a: 'escuchamos', o: ['escucháis', 'escuchan'], f: 'Nosotros escuchamos música.' },

  /* Vocabulario */
  { t: 'Vocabulario', q: 'Lo contrario de «grande»', a: 'pequeño', o: ['alto', 'nuevo'], f: 'grande ↔ pequeño' },
  { t: 'Vocabulario', q: 'Lo contrario de «abrir»', a: 'cerrar', o: ['comer', 'leer'], f: 'abrir ↔ cerrar' },
  { t: 'Vocabulario', q: 'Lo contrario de «bueno»', a: 'malo', o: ['alto', 'rojo'], f: 'bueno ↔ malo' },
  { t: 'Vocabulario', q: '¿Qué es una fruta?', a: 'la manzana', o: ['el pan', 'el queso'], f: 'La manzana es una fruta.' },
  { t: 'Vocabulario', q: '¿Qué es un color?', a: 'verde', o: ['lunes', 'mesa'], f: 'El verde es un color.' },
  { t: 'Vocabulario', q: 'El día después del lunes', a: 'martes', o: ['jueves', 'domingo'], f: 'lunes → martes' },
  { t: 'Vocabulario', q: 'Diez más cinco', a: 'quince', o: ['catorce', 'cincuenta'], f: '10 + 5 = quince' },
  { t: 'Vocabulario', q: '¿Qué es un animal?', a: 'el perro', o: ['la silla', 'el tren'], f: 'El perro es un animal.' },
  { t: 'Vocabulario', q: '¿Con qué escribes?', a: 'el bolígrafo', o: ['el plato', 'la cama'], f: 'Escribo con el bolígrafo.' },

  /* La calle (las tiendas y las cosas que ves en el juego) */
  { t: 'La calle', q: 'Compro pan en…', a: 'la panadería', o: ['la farmacia', 'la librería'], f: 'Compro pan en la panadería.' },
  { t: 'La calle', q: 'Compro medicinas en…', a: 'la farmacia', o: ['la frutería', 'la zapatería'], f: 'Compro medicinas en la farmacia.' },
  { t: 'La calle', q: 'Compro libros en…', a: 'la librería', o: ['la panadería', 'la heladería'], f: 'Compro libros en la librería.' },
  { t: 'La calle', q: 'Compro zapatos en…', a: 'la zapatería', o: ['la frutería', 'la farmacia'], f: 'Compro zapatos en la zapatería.' },
  { t: 'La calle', q: 'Compro fruta en…', a: 'la frutería', o: ['la librería', 'la zapatería'], f: 'Compro fruta en la frutería.' },
  { t: 'La calle', q: 'El tranvía es un medio de…', a: 'transporte', o: ['comida', 'ropa'], f: 'El tranvía es un medio de transporte.' },
  { t: 'La calle', q: 'De noche, la farola da…', a: 'luz', o: ['agua', 'pan'], f: 'De noche, la farola da luz.' },
  { t: 'La calle', q: 'Las naranjas crecen en el…', a: 'naranjo', o: ['manzano', 'olivo'], f: 'Las naranjas crecen en el naranjo.' },
  { t: 'Vocabulario', q: 'Lo contrario de «rápido»', a: 'lento', o: ['alto', 'nuevo'], f: 'rápido ↔ lento' },
  { t: 'Vocabulario', q: 'Lo contrario de «caliente»', a: 'frío', o: ['dulce', 'grande'], f: 'caliente ↔ frío' },
  { t: 'Vocabulario', q: 'Un día tiene veinticuatro…', a: 'horas', o: ['minutos', 'semanas'], f: 'Un día tiene veinticuatro horas.' },
  { t: 'Vocabulario', q: 'Una semana tiene siete…', a: 'días', o: ['meses', 'horas'], f: 'Una semana tiene siete días.' },
  { t: 'Vocabulario', q: 'El día después del viernes', a: 'sábado', o: ['jueves', 'lunes'], f: 'viernes → sábado' },
  { t: 'Vocabulario', q: '¿De qué color es el limón?', a: 'amarillo', o: ['azul', 'negro'], f: 'El limón es amarillo.' },

  /* Cultura de España */
  { t: 'Cultura', q: 'La capital de España es…', a: 'Madrid', o: ['Barcelona', 'Sevilla'], f: 'La capital de España es Madrid.' },
  { t: 'Cultura', q: 'La Sagrada Familia está en…', a: 'Barcelona', o: ['Madrid', 'Granada'], f: 'La Sagrada Familia está en Barcelona.' },
  { t: 'Cultura', q: 'La Alhambra está en…', a: 'Granada', o: ['Bilbao', 'Valencia'], f: 'La Alhambra está en Granada.' },
  { t: 'Cultura', q: 'La paella es típica de…', a: 'Valencia', o: ['Galicia', 'Asturias'], f: 'La paella es típica de Valencia.' },
  { t: 'Cultura', q: 'El flamenco es típico de…', a: 'Andalucía', o: ['Galicia', 'Cataluña'], f: 'El flamenco es típico de Andalucía.' },
  { t: 'Cultura', q: 'En España se paga con…', a: 'euros', o: ['dólares', 'libras'], f: 'En España se paga con euros.' },
  { t: 'Cultura', q: 'El Museo del Prado está en…', a: 'Madrid', o: ['Sevilla', 'Bilbao'], f: 'El Museo del Prado está en Madrid.' },
  { t: 'Cultura', q: '¿Quién escribió «Don Quijote»?', a: 'Cervantes', o: ['Picasso', 'Gaudí'], f: 'Cervantes escribió «Don Quijote».' },
  { t: 'Cultura', q: 'Picasso fue…', a: 'pintor', o: ['cantante', 'futbolista'], f: 'Picasso fue pintor.' },
  { t: 'Cultura', q: 'Gaudí fue…', a: 'arquitecto', o: ['futbolista', 'cantante'], f: 'Gaudí fue arquitecto.' },
  { t: 'Cultura', q: 'El gazpacho es una sopa…', a: 'fría', o: ['caliente', 'dulce'], f: 'El gazpacho es una sopa fría.' },
  { t: 'Cultura', q: 'En Nochevieja, en España se comen doce…', a: 'uvas', o: ['naranjas', 'galletas'], f: 'En Nochevieja, en España se comen doce uvas.' },
  { t: 'Cultura', q: 'Las islas Canarias están en el océano…', a: 'Atlántico', o: ['Pacífico', 'Índico'], f: 'Las islas Canarias están en el océano Atlántico.' },
  { t: 'Cultura', q: 'En la Tomatina se tiran…', a: 'tomates', o: ['flores', 'naranjas'], f: 'En la Tomatina se tiran tomates.' },
];
