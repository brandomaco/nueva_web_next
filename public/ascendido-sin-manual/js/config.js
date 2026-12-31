// Lo que cambia entre el prototipo y el lanzamiento vive aquí.
export const config = {
  moneda: 'US$',
  precio: 99,            // Precio de lanzamiento
  precioNormal: 149,     // Precio regular. Igual al anterior = sin oferta
  finOferta: '2027-01-31T23:59:59-05:00', // Después de esta hora (Perú) la página muestra el precio regular
  checkoutUrl: 'https://pay.hotmart.com/R109161306V?off=560cnse2',       // Pago del precio de lanzamiento en Hotmart. Vacío = vista previa
  checkoutUrlNormal: 'https://pay.hotmart.com/R109161306V?off=602wj1uo', // Pago del precio regular. Sin ?off= Hotmart cobra el precio base de pruebas
  demo: false,           // Muestra los avisos de prototipo
};
