# Validación contra NIOSH DRIFT 2.0

Referencia: el reporte *Manual Blast Design Example* que imprime DRIFT 2.0 ([archivo de referencia](../tests/fixtures/drift_manual_example_report.txt)).
- Sección: galería en arco de 6.0 × 5.0 m (hastiales de 4.0 m, arco de 1.0 m).
- Perforación: taladros Ø48 mm de 4.0 m, dos taladros vacíos de Ø104 mm.
- Explosivo: emulsión en manga a 24, 34 y 48 mm.
- Roca y modelos: constante de roca 0.40, diseño Holmberg, modelo de daño Ash modificado por energía.

`npm test` comprueba cada fila de la tabla siguiente.

| Magnitud | MyBlasting | DRIFT 2.0 | |
|---|---|---|---|
| Rd voladura suave / buffer / plena | 0.3108 / 0.4403 / 0.6216 m | 0.3108 / 0.4403 / 0.6216 m | ✓ |
| Bmax suave / buffer / plena / arrastre | 0.9000 / 1.0947 / 1.2575 / 1.4060 m | igual | ✓ |
| Bmax del arranque Q1–Q4 | 0.2272 / 0.2211 / 0.4463 / 0.6898 m | 0.2272 / 0.2210 / 0.4463 / 0.6897 m | ✓ |
| Distancia entre taladros del arranque Q1–Q4 | 0.2365 / 0.3950 / 0.8257 / 1.4745 m | 0.2365 / 0.3949 / 0.8255 / 1.4743 m | ✓ |
| Centro del arranque | −0.54, 1.68 m | −0.54, 1.67 m | ✓ |
| Corona / hastiales / arrastres / Ayuda B / Ayuda C | 11 / 8 / 6 / 6 / 10 | 11 / 8 / 6 / 6 / 10 | ✓ |
| Taladros, longitud perforada | 59, 236 m | 59, 236 m | ✓ |
| Taladros por retardo (16 intervalos) | 2,2,2,2,2,2,2,2,2,4,5,5,8,11,4,2 | igual | ✓ |
| Alturas de los taladros de hastial | 3.39, 2.67, 1.95, 1.23 m | 3.37, 2.64, 1.91, 1.18 m | ≈ 5 cm |
| Área de la frente | **28.09 m²** | 44.18 m² | error de DRIFT |
| Carga total | **240.50 kg** | 304.19 kg | error de DRIFT |
| Factor de potencia | **2.09 kg/m³** | 1.69 kg/m³ | consecuencia de los errores anteriores |

## Errores encontrados en DRIFT 2.0
1. **Área de la frente.** Una galería de 6.0 m de ancho con hastiales de 4.0 m y un arco circular de 1.0 m (R = 5 m) tiene un área de 24.00 + 4.09 = 28.09 m². DRIFT reporta 44.175 m², que equivale a 24 + 16.09 (sector circular) + 4.09 (segmento circular): el arco se cuenta dos veces. El área con lookout (50.56 m²) tiene el mismo error. El volumen, el tonelaje y todos los factores por m³ y por tonelada lo heredan.
2. **Carga de la Ayuda C.** Los totales de carga listan 20 taladros de la Ayuda C y 127.39 kg, pero solo se perforan 10: el número de taladros es 59, la longitud perforada es 236 m y la tabla de retardos tiene 16 taladros de ayudas en total. La carga total real es 240.50 kg.
3. **Tabla de relación de acoplamiento.** Las columnas de Johnson y Sher son idénticas a la columna de la suma de Holmberg–Persson. La unidad de la desviación angular se imprime como «mm» en lugar de m/m.

## Diferencias restantes
- Holmberg–Persson: los radios de DRIFT son unas 2.2 veces menores que los que da la fórmula integral publicada, con cualquier relación de acoplamiento. La variante de DRIFT no está documentada, por lo que MyBlasting mantiene la fórmula publicada.
- Q5 (no se perfora): DRIFT reporta Bmax 1.2466 m, MyBlasting 0.945 m.
- Espaciamiento de los taladros de hastial: 0.719 m contra 0.73 m.

![Dibujo DXF del diseño de ejemplo abierto en un programa CAD](img/drift-comparison-cad.png)

*Dibujo DXF exportado del diseño de ejemplo y abierto en un programa CAD: círculos de daño en rojo (contorno) y verde (ayudas y arrastres). Imagen del proyecto original OpenRound.*
