// Catálogo. El orden define también los relacionados: cada producto
// sugiere los que le siguen en la lista (de forma circular).
const PRODUCTOS = [
  { id: 'americano', seccion: 'cafeteria', nombre: 'Cafe Americano', precio: 1500, corta: 'Negro, intenso y recién molido.', larga: 'Café negro recién molido, intenso y aromático.' },
  { id: 'leche', seccion: 'cafeteria', nombre: 'Cafe con Leche', precio: 1800, corta: 'Espresso con leche vaporizada.', larga: 'Café espresso con leche vaporizada y una capa suave de espuma.' },
  { id: 'espresso', seccion: 'cafeteria', nombre: 'Espresso', precio: 1200, corta: 'Corto y con cuerpo.', larga: 'Corto, intenso y con cuerpo.' },
  { id: 'medialuna', seccion: 'cafeteria', nombre: 'Medialuna de Manteca', precio: 600, corta: 'Dorada y almibarada.', larga: 'Medialuna de manteca, dorada y almibarada.' },
  { id: 'miga', seccion: 'almuerzo', nombre: 'Sandwich de Miga', precio: 1200, corta: 'Jamón y queso.', larga: 'Sándwich de miga de jamón y queso.' },
  { id: 'cesar', seccion: 'almuerzo', nombre: 'Ensalada César', precio: 4500, corta: 'Pollo, croutons y parmesano.', larga: 'Lechuga, pollo, croutons y parmesano.' },
  { id: 'wrap', seccion: 'almuerzo', nombre: 'Wrap de Pollo', precio: 4500, corta: 'Con vegetales frescos.', larga: 'Wrap de pollo con vegetales frescos.' },
  { id: 'cola', seccion: 'bebidas', nombre: 'Gaseosa Cola 500ml', precio: 1600, corta: 'Bien fría.', larga: 'Gaseosa cola bien fría, 500 ml.' },
  { id: 'agua', seccion: 'bebidas', nombre: 'Agua Mineral 500ml', precio: 1200, corta: 'Sin gas.', larga: 'Agua mineral sin gas, 500 ml.' },
  { id: 'combo', seccion: 'promos', nombre: 'Combo Desayuno', precio: 2500, corta: 'Café con leche, dos medialunas y jugo.', larga: 'Café con leche, dos medialunas y jugo de naranja.' },
];

const SECCIONES = [
  { id: 'cafeteria', titulo: 'Cafetería y panadería' },
  { id: 'almuerzo', titulo: 'Almuerzo' },
  { id: 'bebidas', titulo: 'Bebidas' },
];
