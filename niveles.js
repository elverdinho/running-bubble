// I 12 livelli: ogni arena del kart = un blocco del corso dell'avventura (secuencia.js), in ordine A1 -> A2
// cd = città di secuencia.js da cui vengono unità, tema e domande · mus = son/<mus>.mp3 · v = velocità alla partenza e al traguardo
const L = [
  ['pueblo', 'Bubbleland', 'El pueblo', 'A1', ['bubbleland'], 'mus_feria', 'Presentarse', 'Знайомство'],
  ['sol', 'Costa del Sol', 'Málaga', 'A1', ['malaga'], 'mus_costa', 'La familia y el trabajo', 'Родина і робота'],
  ['granada', 'Granada', 'Andalucía', 'A1', ['granada'], 'mus_granada', 'Describir, preguntar y saludar', 'Описувати, питати й вітатися'],
  ['mancha', 'La Mancha', 'Castilla-La Mancha', 'A1', ['cordoba', 'toledo'], 'mus_mancha', 'La casa, la clase y dónde está', 'Дім, клас і де це'],
  ['feria', 'La Feria', 'Sevilla', 'A1', ['sevilla'], 'mus_feria', 'Moverse por la ciudad', 'Пересуватися містом'],
  ['fallas', 'Las Fallas', 'Valencia', 'A1', ['valencia'], 'mus_fallas', 'Los verbos irregulares', 'Неправильні дієслова'],
  ['madrid', 'Madrid de noche', 'Madrid', 'A1', ['madrid'], 'mus_madrid', 'Comparar y contar el día', 'Порівнювати й розповідати про день'],
  ['costa', 'Costa Brava', 'Cataluña', 'A1', ['alicante'], 'mus_costa', 'Comer, gustar y vestirse', 'Їсти, любити й одягатися'],
  ['barcelona', 'Barcelona', 'Cataluña', 'A1', ['barcelona'], 'mus_barcelona', 'Las obligaciones y las razones', 'Обовʼязки і причини'],
  ['pirineos', 'Los Pirineos', 'Aragón', 'A2', ['zaragoza', 'norte'], 'mus_pirineos', 'Repasar, la cocina y comparar', 'Повторення, кухня і порівняння'],
  ['norte', 'El Norte', 'Asturias', 'A2', ['castilla', 'galicia'], 'mus_norte', 'Lo que has hecho hoy y tus planes', 'Що ти зробив сьогодні і твої плани'],
  ['canarias', 'Volcán de Canarias', 'Canarias', 'A2', ['baleares', 'estrecho'], 'mus_canarias', 'Contar el viaje: antes, ahora y después', 'Розповісти про подорож: раніше, зараз і потім']
];
export const SEG = 240; // una carrera completa: unos cuatro minutos
export const NIVELES = L.map(([id, nombre, region, nivel, cd, mus, es, ua], i) => { const a = 12 + i * .22, b = 19 + i * .33; return { i, n: i + 1, id, nombre, region, nivel, cd, mus, tema: [es, ua], v: [a, b], largo: Math.round(SEG * (b - a) / Math.log(b / a)) }; });
