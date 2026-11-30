# Historial de cambios

## 1.3.0 — Modo app en el celular
- En pantallas de hasta 720 px la interfaz cambia a un **modo app**: pantalla completa, encabezado compacto con el nombre de la etapa y una barra de progreso, **12 pantallas que se deslizan** (Proyecto, Método y modelo, Geometría, Perforación, Arranque, Macizo rocoso, Explosivos, Factores, Parámetros del modelo, Costos, Plano y Resultados), flechas ‹ › y barra inferior (Etapas, Plano, Resultados, Más).
- Las acciones (guardar, abrir, CSV, DXF, informe, tema, método, instalar) pasan a un panel inferior en «Más». La lista de etapas permite saltar a cualquiera.
- Zoom con dos dedos en el plano; en el plano se cambia de pantalla deslizando desde el borde o con las flechas.
- El escritorio no cambia. El motor de cálculo y la validación contra DRIFT tampoco: las 19 pruebas pasan.

## 1.2.0 — MyBlasting · JRamos
- Adaptación al español de OpenRound 1.1.0: interfaz, informes, documentación y mensajes, todo en español (números con punto decimal, formato es-PE).
- Nuevo nombre **MyBlasting**, subtítulo **JRamos** y nueva identidad visual en negro y fucsia (tema oscuro por defecto, tema claro disponible).
- Se quitó el selector de idiomas (inglés, turco y ruso); la app queda solo en español.
- Instalación en el celular: manifiesto, *service worker* (funciona sin conexión) e íconos. Diseño adaptado a pantallas pequeñas: encabezado y herramientas en una fila deslizable, plano fijo arriba y datos debajo.
- Botón **Instalar app** dentro de la aplicación, página `404.html` de respaldo y la app compilada se incluye en la raíz del repositorio para publicarla sin workflow. Probado bajo subcarpeta, sin internet y con la comprobación de instalabilidad de Chrome.
- Se agregó el archivo LICENSE con el aviso de copyright original de OpenRound y el de esta adaptación.
- El motor de cálculo y la validación contra DRIFT no cambian: las 19 pruebas pasan.

## 1.1.0 — 2026-11-21 (OpenRound)
- Formas de sección: arco, techo plano, rectángulo redondeado y herradura, con controles deslizantes para la flecha del arco, el radio de esquina y el radio del hastial.
- Importación de perfiles topografiados desde DXF (polilíneas 2D y 3D, líneas, arcos, splines) y CSV/TXT. Se detectan las coordenadas en milímetros, las secciones 3D se proyectan a su plano vertical y se manejan los escaneos con ruido.
- Nuevo motor geométrico basado en desfases de polígonos (Clipper); la validación contra DRIFT no cambia.

## 1.0.0 — 2026-11-21 (OpenRound)
- Diseños Holmberg, Fila buffer y Región de carga y ocho modelos de daño, validados contra NIOSH DRIFT 2.0.
- Hoja de dibujo tipo CAD: cotas, espaciamientos, Detalle A del arranque, bloque de título, regla con ajuste e información al pasar el cursor.
- Cobertura del perímetro y verificación de sobreexcavación, comparación de modelos, costos.
- Exportaciones a CSV, DXF, JSON y PDF/HTML. Interfaz en inglés, turco y ruso. Temas claro y oscuro. Aplicación de escritorio para Windows.
