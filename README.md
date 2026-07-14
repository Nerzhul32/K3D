# Panel de gestión

Aplicación web para administrar cotizaciones, trabajos, historial y configuración de una operación de fabricación bajo pedido.

## Estructura

- `index.html` contiene la interfaz principal.
- `css/style.css` reúne layout, componentes y responsive.
- `js/` separa la lógica por módulos: almacenamiento, configuración, trabajos, dashboard, calculadora, PDF y UI.
- `assets/` guarda logos, imágenes e íconos.

## Flujo principal

1. Crear una cotización desde `Nueva Cotización`.
2. Calcular un estimado referencial en CLP usando costo base, multiplicador y dólar observado.
3. Definir el precio final de forma independiente.
4. Guardar el trabajo y seguirlo desde `Trabajos` o `Historial`.
5. Configurar identidad de empresa, PDF y respaldos desde `Configuración`.

## Estado actual

- IDs de trabajo con prefijo `PG-####`.
- Datos persistidos en `localStorage` con claves `panel_gestion_*`.
- Branding de empresa configurable en interfaz y PDF.
- Respaldo e importación en JSON incluidos.

## Desarrollo

- Se recomienda abrir la app con un servidor local para reducir problemas de `localStorage` y dependencias externas.
- El namespace global interno sigue siendo `K3D` por compatibilidad; no representa la marca visible del producto.
