# Política de firma de código

> **Nota sobre MyBlasting.** Este documento describe la política del proyecto original **OpenRound**, del que MyBlasting es una adaptación en español. Los ejecutables de MyBlasting **no están firmados** y esta adaptación no ha solicitado la firma gratuita de SignPath. Se conserva el texto traducido como referencia y como plantilla, por si más adelante se solicita; en ese caso habría que actualizar los nombres, los roles y las cuentas.

Firma de código gratuita proporcionada por [SignPath.io](https://signpath.io), con certificado de la [SignPath Foundation](https://signpath.org).

*Estado (proyecto original): el proyecto solicitó el programa de código abierto de la SignPath Foundation. Hasta que sea aceptado, las versiones no se firman.*

## Qué se firma

- `OpenRound-<versión>-setup.exe` (instalador NSIS) y la aplicación `OpenRound.exe` que contiene
- `OpenRound-<versión>-portable.exe` (dentro del zip portátil)

Solo se firman estos artefactos. Los construye el [workflow de publicación](../.github/workflows/release.yml) en ejecutores alojados por GitHub a partir de una versión publicada de este repositorio público. Ningún binario se construye ni se sube a mano. El nombre del producto en los archivos firmados es siempre *OpenRound* y la versión del producto coincide con la etiqueta de la publicación.

Los componentes de terceros incluidos (Electron, Clipper, la tipografía Archivo) son de código abierto y no se presentan como código de OpenRound.

## Roles del equipo

| Rol | Integrantes |
|---|---|
| Autores (pueden cambiar el código fuente sin más revisión) | [@furkankasa](https://github.com/furkankasa) |
| Revisores (revisan todos los cambios de colaboradores externos) | [@furkankasa](https://github.com/furkankasa) |
| Aprobadores (aprueban cada solicitud de firma) | [@furkankasa](https://github.com/furkankasa) |

Todo cambio de colaboradores externos se revisa en una *pull request* antes de integrarse. Todos los integrantes del equipo usan autenticación multifactor en GitHub y SignPath.

## Privacidad

Este programa no transferirá información a otros sistemas en red, salvo que el usuario o la persona que lo instala u opera lo solicite expresamente. Todos los cálculos se ejecutan localmente y los archivos de proyecto se guardan solo donde el usuario elija. Los componentes incluidos (Electron, Clipper, Archivo) no recopilan ni envían datos.

## Instalación y desinstalación

El instalador agrega accesos directos en el menú Inicio y en el escritorio para el usuario actual y registra un desinstalador estándar (*Configuración → Aplicaciones → Aplicaciones instaladas → MyBlasting → Desinstalar*). La versión portátil no escribe nada en el sistema. MyBlasting no cambia la configuración del sistema.

## Antes de firmar

Mientras las versiones no estén firmadas, Windows SmartScreen puede mostrar «Windows protegió su PC» la primera vez que se ejecute (elige *Más información → Ejecutar de todos modos*). La versión web no requiere instalación.
