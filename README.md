# MyBlasting · JRamos

**Diseño de voladura de galerías y análisis de daño del contorno. Código abierto: funciona en el navegador, en el celular Android y en Windows.**

MyBlasting diseña la voladura del frente de una galería o túnel subterráneo: arranque, ayudas (tajeo), buffer, contorno y arrastres, además del carguío, los retardos y los costos. Después comprueba hasta dónde llega el daño de la voladura más allá del perímetro de diseño. Reproduce los métodos del programa **DRIFT 2.0** de NIOSH (Pub. 2019-129, dominio público). Añade una hoja de dibujo tipo CAD, cualquier forma de sección, importación de perfiles topografiados y exportaciones para programas de planificación minera.

> **Autoría.** MyBlasting es una **adaptación al español de [OpenRound](https://github.com/furkankasa/openround)** (licencia MIT, autoría original de sus colaboradores, ver [LICENSE](LICENSE)). El motor de cálculo, la validación contra DRIFT 2.0, la hoja de dibujo y las exportaciones vienen de ese proyecto. En esta versión se tradujo toda la interfaz y la documentación al español, se cambió el nombre y la identidad visual (fucsia y negro) y se añadió la instalación en el celular.

![MyBlasting, tema oscuro](docs/img/myblasting-oscuro.png)

## Publicar en GitHub Pages y usarla en el celular

La app **ya compilada está en la raíz de este repositorio** (`index.html`, `404.html`, `manifest.webmanifest`, `sw.js` y los dos íconos), así que no hace falta ningún workflow.

1. Sube todo el contenido de esta carpeta a tu repositorio de GitHub. Si solo puedes subir archivos sueltos desde el celular, sube al menos esos 6 archivos a la **raíz** (no dentro de una carpeta).
2. En **Settings → Pages**, en *Build and deployment → Source*, elige **Deploy from a branch**, rama `main` y carpeta **/ (root)**. Guarda.
3. Espera 1 o 2 minutos y abre la dirección:
   - repositorio llamado `TU-USUARIO.github.io` → `https://TU-USUARIO.github.io/`
   - cualquier otro nombre, por ejemplo `app3` → `https://TU-USUARIO.github.io/app3/` (la raíz sola, sin `/app3/`, da 404).
4. **Cómo se siente como app:** en el celular la interfaz se organiza en **12 pantallas que se deslizan** hacia los lados (una por etapa), con barra inferior (Etapas, Plano, Resultados, Más), zoom con dos dedos en el plano y las acciones en un panel inferior. En el plano, desliza desde el borde de la pantalla para cambiar de pantalla (o usa las flechas ‹ ›). Para ver el plano más grande, gira el celular.

**Instalarla en Android (Chrome):** abre la dirección y toca el botón **Instalar app** de la parte superior, o el menú ⋮ → **Instalar app**. Queda como una app con su ícono y, después de la primera visita, **funciona sin internet**.

*Alternativa:* si prefieres que GitHub la compile, elige **GitHub Actions** como *Source* y haz un *commit* en `main`; el workflow `.github/workflows/pages.yml` corre las pruebas, compila y publica. Con `npm run build` se regeneran los archivos de la raíz.

![MyBlasting en el celular](docs/img/myblasting-celular.png)

## Qué hace

| | |
|---|---|
| **Métodos de diseño** | Holmberg (Persson, Holmberg y Lee), Fila buffer (NIOSH), Región de carga |
| **Modelos de daño** | Ash modificado (energía, presión), Langefors–Kihlström, Etkin, Holmberg–Persson (integral y suma), Johnson, Sher |
| **Formas de sección** | Techo en arco, techo plano, rectángulo redondeado, herradura, con controles deslizantes para la flecha del arco, el radio de esquina y el radio del hastial. También puedes **importar un perfil topografiado** desde DXF, CSV o TXT: polilíneas 2D o 3D, en mm o m. La sección se proyecta y se normaliza automáticamente, y se manejan los escaneos láser con ruido. |
| **Hoja de dibujo** | Zoom y desplazamiento, cadenas de cotas, espaciamientos entre taladros, Detalle A del arranque, bloque de título, información al pasar sobre cada taladro y una regla que se ajusta a taladros, bocas, esquinas y al contorno |
| **Verificaciones** | Cobertura del perímetro por los círculos de daño y profundidad del daño más allá del contorno de diseño en cualquier plano entre la boca y el fondo. Comparación lado a lado de todos los modelos de daño. |
| **Salidas** | Lista de taladros (CSV), dibujo (DXF: plano 2D de la frente y trazas 3D de los taladros), archivo de proyecto (JSON), informe PDF/HTML, costo por voladura, por metro y por tonelada |
| **Interfaz** | Español · tema oscuro (negro y fucsia) y claro · funciona sin conexión · instalable en Android |

![Tema claro](docs/img/myblasting-claro.png)

## Validado contra DRIFT 2.0

El proyecto por defecto es el *Manual Blast Design Example* de DRIFT 2.0. Las pruebas de `tests/` reproducen su reporte ([archivo de referencia](tests/fixtures/drift_manual_example_report.txt)) y se ejecutan en cada *commit*:

| Magnitud | MyBlasting | DRIFT 2.0 |
|---|---|---|
| Radio de daño, suave / buffer / plena (m) | 0.3108 / 0.4403 / 0.6216 | 0.3108 / 0.4403 / 0.6216 |
| Burden máximo, suave / buffer / plena / arrastre (m) | 0.9000 / 1.0947 / 1.2575 / 1.4060 | igual |
| Distancia entre taladros del arranque Q1–Q4 (m) | 0.2365 / 0.3950 / 0.8257 / 1.4745 | 0.2365 / 0.3949 / 0.8255 / 1.4743 |
| Centro del arranque (m) | −0.54, 1.68 | −0.54, 1.67 |
| Corona / hastiales / arrastres / Ayuda B / Ayuda C (taladros) | 11 / 8 / 6 / 6 / 10 | 11 / 8 / 6 / 6 / 10 |
| Retardos (taladros por retardo) | idéntico, 16 intervalos | |

Al reproducir el reporte se encontraron tres errores en DRIFT 2.0. Los detalles están en [docs/validation.md](docs/validation.md).
1. **Área de la frente:** el arco se cuenta dos veces. Para una galería de 6.0 × 5.0 m, DRIFT reporta 44.18 m², pero el área real es 28.09 m². Por eso el volumen y el tonelaje salen cerca de 57 % más altos y el factor de potencia sale demasiado bajo (1.69 en lugar de 2.09 kg/m³).
2. **La carga de la Ayuda C** se cuenta dos veces: DRIFT reporta 304.19 kg y la carga real es 240.50 kg.
3. En la tabla de relación de acoplamiento, las columnas de Johnson y Sher repiten la columna de Holmberg–Persson.

## Perfiles importados

![Diseño sobre un perfil topografiado con sobreexcavación](docs/img/myblasting-perfil-importado.png)

Pulsa **Importar perfil topografiado…** y elige un DXF (LWPOLYLINE, POLYLINE, POLYLINE 3D, cadenas de LINE/ARC o SPLINE) o un archivo CSV/TXT con `x,y` o `x,y,z` por línea. Si el archivo tiene varias formas cerradas, eliges la correcta. Hay archivos de ejemplo en [`samples/`](samples/).

## Estructura del proyecto

```
index.html, 404.html, manifest.webmanifest, sw.js, icon-*.png   la app ya compilada (se publica tal cual)
src/        engine.js (cálculos y geometría), app.js (interfaz), i18n.js (textos en español), defaults.js, index.template.html
lib/        clipper.min.js (desfase de polígonos)
fonts/      Archivo (SIL OFL)
pwa/        manifest, service worker e íconos para instalar la app en el celular
desktop/    Cascarón Electron: diálogos nativos de guardado, informes PDF
tests/      Validación contra DRIFT y pruebas de formas de sección (node --test)
docs/       métodos, validación, firma de código
samples/    perfiles de ejemplo en DXF y CSV
```

```bash
npm test          # pruebas del motor
npm run build     # → dist/index.html (un solo archivo, funciona sin conexión) + archivos de instalación
cd desktop && npm install && npm run dist:win   # ejecutable de Windows (portátil e instalador)
```

## Métodos y referencias

Las ecuaciones, los supuestos y las referencias están en [docs/methods.md](docs/methods.md). Las fuentes principales son:
- NIOSH [2019]. *A blast design technique to reduce risk of injury from ground falls (DRIFT)*. Kuchta M., Iverson S., Hustrulid W. DHHS (NIOSH) Pub. N.º 2019-129.
- Persson P-A., Holmberg R., Lee J. [1994]. *Rock blasting and explosives engineering*. CRC Press.

## Instalación y desinstalación (Windows)

- **Instalador** (`MyBlasting-x.y.z-setup.exe`): se instala para el usuario actual y agrega accesos directos en el menú Inicio y en el escritorio. Para quitarlo, usa *Configuración → Aplicaciones → Aplicaciones instaladas → MyBlasting → Desinstalar*, o ejecuta `Uninstall MyBlasting.exe` en la carpeta de instalación.
- **Portátil** (`…-portable.zip`): descomprime y ejecuta. No escribe nada en el sistema; borra el archivo para quitarlo.
- **Web** (`…-web.html` o el enlace de GitHub Pages): no requiere instalación.

MyBlasting no cambia la configuración del sistema ni envía datos por la red. Los proyectos se guardan solo donde tú elijas.

## Firma de código

Los ejecutables de Windows de MyBlasting **no están firmados**. La política de firma gratuita de SignPath que se describe en [docs/code-signing.md](docs/code-signing.md) corresponde al proyecto original OpenRound; MyBlasting no ha hecho esa solicitud.

## Aviso

MyBlasting es una herramienta de diseño conceptual. Es una implementación independiente de métodos publicados. **No es un producto de NIOSH ni cuenta con su respaldo.** Verifica cada diseño con pruebas de campo y un ingeniero de voladura calificado, y cumple la normativa de explosivos de tu operación.

## Licencia y autoría

[MIT](LICENSE). Se conserva el aviso de copyright de OpenRound y se añade el de esta adaptación (JRamos). Incluye: Clipper (licencia Boost) y la tipografía Archivo (SIL OFL 1.1). Proyecto original: <https://github.com/furkankasa/openround>.
