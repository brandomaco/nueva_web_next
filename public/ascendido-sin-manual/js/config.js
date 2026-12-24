// Lo que cambia entre el prototipo y el lanzamiento vive aquí.
export const config = {
  moneda: 'US$',
  precio: 49,            // Precio de lanzamiento
  precioNormal: 99,      // Precio regular. Igual al anterior = sin oferta
  finOferta: '2027-01-31T23:59:59-05:00', // Después de esta hora (Perú) la página muestra el precio regular
  checkoutUrl: 'https://pay.hotmart.com/R109161306V', // Enlace de pago de Hotmart. Vacío = vista previa
  demo: false,           // Muestra los avisos de prototipo
};
