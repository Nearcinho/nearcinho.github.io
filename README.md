# Preview JOCC Abogados

Vista previa estática publicada con GitHub Pages. Fuente y código: `Nearcinho/jocc-abogados` (privado).

## Mantener los cambios
Esta rama modifica la exportación estática. Antes de regenerarla desde el repositorio privado, trasladar a las plantillas el retrato y su pie de foto en Inicio y La firma, las tarjetas de artículos y sus fechas, la portada, el pie de página y los textos de contacto. Incorporar también los cambios en assets/css, assets/js y assets/lexia a sus fuentes y conservar assets/img/jorge-cuevas.webp. Verificar el parecido con el director antes de publicar.

La raíz de esta rama es una vista previa con noindex. Para generar una copia aparte con Node, usar una carpeta de salida inexistente fuera del sitio.

    node scripts/preparar-sitio.mjs nearcinho.github.io ../preview-jocc
    node scripts/preparar-sitio.mjs jocc.mx ../produccion-jocc

Los tres borradores continúan accesibles con noindex, fuera del sitemap. Antes de publicar, validar el contenido con el despacho, ajustar autoría y fechas reales y actualizar las fichas, metadatos y sitemap. Si deben quedar privados, retirar también los archivos y enlaces públicos.

Los clics en los enlaces de contacto del formulario se registran como jocc_click_whatsapp y jocc_click_email con source=form. Reservar generate_lead y appointment_booked para futuras confirmaciones de recepción y reserva. El correo mantiene su configuración actual.

## Plan editorial para revisión del despacho
- Costos de asesoría empresarial en Zapopan. Explicar alcance, entregables y factores de cotización.
- Auditoría laboral para patrones de Guadalajara. Incorporar la lista documental al borrador existente.
- Incumplimiento de contratos mercantiles. Distinguir revisión del contrato, negociación y litigio.
- Recuperación de deudas empresariales. Añadir ejemplos documentales al borrador de cobranza.
- Compra de inmuebles en Jalisco. Describir la revisión de antecedentes y del contrato.
- Asesoría recurrente para empresas en Guadalajara y Zapopan. Comparar necesidades puntuales y periódicas.
