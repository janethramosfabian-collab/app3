# Métodos

Todas las magnitudes están en unidades SI: m, kg, MPa y km/s para la VOD. La potencia del explosivo es relativa al ANFO (SG 0.82, AWS 3.82 MJ/kg).

## Geometría
Toda sección es un polígono cerrado. Los desfases (contorno con lookout, fila buffer, región de carga plena) se calculan con Clipper usando esquinas a inglete, de modo que los hastiales rectos y los arcos circulares se desfasan con exactitud.
- Los **hastiales** son los tramos casi verticales del contorno (a menos de 30° de la vertical en una cuerda de 0.3 m) que parten del piso. El resto del contorno es la **corona**.
- El **lookout** es el desfase del fondo de los taladros del perímetro en la parte posterior de la voladura. Los taladros del perímetro, de los hastiales y de los arrastres se perforan a la longitud nominal.
- **Perfiles importados**:
  - Se simplifican a 10 mm (Douglas–Peucker).
  - El piso se lleva a 0 y el centro del piso a x = 0. Las coordenadas mayores que 60 unidades se interpretan como milímetros.
  - Las secciones 3D se proyectan a su plano vertical (dirección horizontal principal y elevación).

## Burdens y espaciamientos (Holmberg)
- Langefors–Kihlström: `B = 0.9 · 25 · De · √[0.4π · (2.65/SGr) · SGe · RWS / (c̄ · f · S/B)]` con `c̄ = c + 0.05`.
  - Arrastres: f = 1.45, S/B = 1.
  - Ayudas (tajeo): f = 1.45, S/B = 1.25.
  - Buffer: f = 1.20, S/B = 1.
- Contorno: `E = 15 · d`, `B = E / 0.8`.
- Burden práctico: `B − F`, donde `F = error de emboquille + desviación angular × longitud del taladro`.

## Arranque (implementación de DRIFT del arranque de Holmberg)
- `φ = de · √n` (diámetro equivalente del taladro vacío), profundidad perforable `H = 0.15 + 34.1φ − 39.4φ²`.
- Q1: `Bmax = 1.545 · φ` (calibración de DRIFT del 1.5φ).
- Qi: `W = HD(i−1) − √2·F`, `Bmax = 0.088 · √(W · q · s / (d · c))` con la constante de roca c sin corregir y s = RWS. Luego `B = Bmax − F` y `HD(i) = √2 · (B + HD(i−1)/2)`.
- Cargas: Q1 usa la carga de voladura suave, Q2 la carga buffer, Q3 y Q4 la carga plena.

## Disposición de las ayudas (tajeo)
- **Ayuda B:** burdens horizontales iguales entre el arranque y los hastiales de la región de carga plena. El número entero de columnas fija la posición horizontal del arranque. Las filas quedan en los bordes inferior y superior del arranque.
- **Ayuda C:** columnas a lo largo de la corona de la región de carga plena, espaciadas a `S/B · B − F`. Las filas se interpolan entre la parte superior de la Ayuda B y la corona.
- **Retardos:** los taladros opuestos del arranque en pares; luego la Ayuda B (primero el lado más ancho), las filas de la Ayuda C, los hastiales, la corona, los arrastres y los arrastres de esquina.

## Modelos de daño (radio de daño práctico Rd)
- Ash modificado, energía: `Rd = 12.5 · De · √(RBS · 2.65/SGr)`. Variante de presión: × De/Dh bajo la raíz.
- Langefors–Kihlström: `Rd = 0.9 · 12.5 · De · √(0.4π · SGe · RWS / (c̄ · f · S/B))`.
- Etkin: c se reemplaza por el factor de carga de las tablas de resistencia al agrietamiento. Los valores de amonita se convierten a energía de ANFO con 4.3/3.82. El promedio «profundo» de la clase 5 en la tabla fuente repite la clase 4, por lo que se usa el punto medio del rango, 0.6 kg/m³.
- PPV de Holmberg–Persson:
  - integral `K [q ∫dz / R^(β/α)]^α`
  - suma `2Kq^α Δz^α Σ R^−β`, cuyo resultado depende de Δz.
- Johnson: `σc = Pw √(rh/Rd) e^(−b·Rd)`, `Pw = Pe (De/Dh)^n`, `Pe = ρ VOD²/8`.
- Sher: zona triturada cuasi estática con expansión de gases de Jones–Miller.

## Magnitudes
- Volumen = promedio del área de diseño y del área con lookout × avance.
- Factores de potencia, de perforación y de energía por m³ y por tonelada.
- Costo = perforación + explosivos + iniciación + costo fijo por voladura.

## Verificación del perímetro
En el plano de sección elegido (boca → fondo), el contorno de diseño se muestrea en 300 puntos. Para cada punto se registra si un círculo de daño lo cubre y qué tan profundo llega el daño más allá de él, a lo largo de la normal hacia afuera (tomada sobre una cuerda de ±0.15 m).

## Referencias
- NIOSH [2019]. A blast design technique to reduce risk of injury from ground falls (DRIFT). Kuchta M, Iverson S, Hustrulid W. DHHS (NIOSH) Pub. No. 2019-129. doi:10.26616/NIOSHPUB2019129
- Persson P-A, Holmberg R, Lee J [1994]. Rock blasting and explosives engineering. CRC Press.
- Iverson SR, Hustrulid WA, Johnson JC [2013]. A new perimeter control blast design concept for underground metal/nonmetal drifting applications. NIOSH RI 9691.
- Holmberg R, Persson P-A [1978]. The Swedish approach to contour blasting. ISEE.
- Etkin MB et al. [2001]. Protecting external rock bodies from blasting damage. Hydrotechnical Construction 35(9).
- Sher EN, Aleksandrova NI [2007]. Effect of borehole charge structure on the parameters of a failure zone in rocks under blasting. J Mining Science 43(4).
- Johnson JC [2010]. The Hustrulid bar — a dynamic strength test and its application to the cautious blasting of rock. Tesis doctoral, Universidad de Utah.

*Las ecuaciones y su organización proceden de la documentación del proyecto original OpenRound (MIT). Los títulos de las referencias se mantienen en su idioma original.*
