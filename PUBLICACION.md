# Publicar Sadoc Studio

El sitio funciona con archivos estáticos. El proceso opcional de Node permite contar interacciones sin contratar un proveedor de analítica. Las dos opciones se probaron en local con Node 24.

## Preparar las páginas

1. Ejecuta `node preparar.mjs` desde la raíz. Comprueba los vínculos locales y reúne las páginas, estilos, scripts y recursos en `dist`.
2. Para alojamiento estático, publica solo el contenido de `dist` o del ZIP. Mantén fuera de la web las auditorías, las notas y los archivos de medición. Usa un alojamiento con HTTPS que conserve las rutas .html.
3. En cuanto el alojamiento asigne una URL estable, configura `SITE_URL` con la raíz completa, incluida la subcarpeta si corresponde, y vuelve a generar y publicar. No hace falta comprar un dominio. Ejemplo en PowerShell con una URL ilustrativa que debes sustituir

```powershell
$env:SITE_URL = "https://ejemplo.invalid/"
node preparar.mjs
```

El generador produce entonces enlaces canónicos, sitemap, robots y direcciones absolutas para la tarjeta de WhatsApp. Sin esa URL solo hay una ruta relativa para la imagen. Genera una carpeta limpia si cambias de dominio o retiras páginas. El ZIP entregado corresponde a la compilación sin dominio.

## Medición opcional

Por defecto el sitio registra eventos en `window.dataLayer` durante la visita, sin persistencia ni envíos de analítica. Para usar el contador propio, emplea un alojamiento Node con almacenamiento persistente, ejecuta el generador y arranca una sola instancia de `node servidor.mjs`. Sirve desde la raíz. Configura `METRICS=1`, el puerto `PORT` del alojamiento y la interfaz `HOST` que indique el proveedor. Para pruebas locales basta con

```powershell
$env:METRICS = "1"
node servidor.mjs
```

Abre [la vista local](http://127.0.0.1:8080). El archivo privado `metricas.json` contiene recuentos por día UTC, evento, página y categorías. Configura `METRICS_FILE` para guardarlo en un volumen persistente fuera de dist. El servidor no expone ese archivo. El contador no guarda direcciones IP, mensajes, identificadores ni contactos. Revisa aparte el registro de peticiones y los controles de tráfico del proveedor. El contador es para bajo volumen, puede incluir bots o repeticiones y no identifica visitantes únicos.

- `page_view_studio` cuenta cargas de página.
- `service_open`, `service_click` y `project_click` cuentan aperturas y navegación.
- `demo_interaction` cuenta las acciones sobre la demo de cuatro ejemplos. `demo_result` indica si el resultado se completó o requiere revisión.
- `contact_click` cuenta intentos por página, posición, canal y tema. WhatsApp no informa al sitio si se abrió la app o se envió el mensaje.

Para registrar resultados reales usa una copia privada de `seguimiento.csv`. Anota totales semanales de conversaciones recibidas, videollamadas coordinadas y realizadas. Evita agregar nombres o teléfonos. Contrasta una semana con otra teniendo en cuenta que las llamadas se pueden concretar después del primer clic.

## Comprobaciones tras publicar

- Abre el sitio desde un móvil, comprueba los cuatro ejemplos y verifica en WhatsApp el destinatario y el texto antes de enviar.
- Comprueba en la página pública el título y la tarjeta de 1200 × 630 al compartir el enlace.
- Verifica que las imágenes, la ficha de contacto y el video NFC estén disponibles. Revisa las preguntas frecuentes y confirma que las condiciones coinciden con tus propuestas comerciales.
