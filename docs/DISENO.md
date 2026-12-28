# Identidad visual — My English

El nombre **My English** fue elegido por el creador. El concepto es una academia personal: sencilla, cálida y sin saturación, coherente con la familia de proyectos My Nexus. Se conserva el símbolo A+ como referencia visual al objetivo académico. La disponibilidad de marca y dominio no se ha verificado.

## Paleta (modo claro)

| Color | Hex | Uso |
|---|---|---|
| Verde bosque | #224C40 | Hero, marca y énfasis principal |
| Verde acción | #286C59 | Botones, enlaces y progreso |
| Salvia | #D9EBBF | Acción principal sobre fondo oscuro y acentos |
| Marfil | #F7F7F1 | Fondo de la interfaz |
| Blanco cálido | #FFFEFA | Tarjetas y navegación |
| Texto | #1F352E | Lectura |
| Gris verdoso | #607269 | Información secundaria |
| Melocotón | #F9E3CE | Acento técnico ASIR |

Los estilos de estados mantienen el significado de acierto y error. El modo oscuro conserva verdes y superficies oscuras; los estilos de tarjetas no dependen exclusivamente del color para transmitir funcionalidad.

## Principios de interfaz

- Inicio: mensaje de bienvenida, dos itinerarios y cinco accesos de práctica. No mezclar los dos temarios.
- Prioridad: continuar aprendizaje; acción secundaria para ver progreso.
- Jerarquía: texto amplio y legible, espacios generosos, contornos suaves, colores de apoyo limitados.
- La frase inglesa del hero aporta una pequeña práctica bilingüe; no se usan imágenes decorativas pesadas.
- Escritorio: menú lateral claro, tarjetas en rejilla y área de lectura.
- Móvil: menú plegable, navegación inferior Inicio/Aprender/ASIR/Progreso, botones táctiles, columnas adaptadas a la pantalla y sin imágenes que consuman espacio.
- Accesibilidad: foco visible, etiquetas de navegación, avisos de progreso, preferencia de movimiento reducido y tema oscuro. Verificación visual manual todavía pendiente.

## Vista previa

Desde la raíz del proyecto:
```bash
node scripts/generate-preview.mjs ../My_English_Vista_Previa.html
```

La vista previa se construye con el HTML, CSS, JS y temario reales en un iframe de anchura seleccionable escritorio (1240px), móvil (390px) y adaptable. No contiene archivos de sonido, deshabilita service worker y mantiene una clave localStorage separada. Sirve para revisar estética y navegación, no como paquete de estudio definitivo.

Código, contenidos y progreso de la instalación principal no cambian al abrir esta vista previa.

## Teacher Ainara (v0.3.0)

Mascota cartoon con pelo largo oscuro, gafas, camiseta rosa, pantalones vaqueros con estrellas y libreta verde. La ilustración surge de la referencia proporcionada por el creador. Aparece completa en el apartado Ayuda, en acceso rápido de Inicio y junto a resultados de retos. Se incluye el PNG, no la fotografía original. El diseño mantiene la paleta marfil/verde/salvia, una navegación móvil de cinco accesos y la separación de tarjetas de retos.


## Identidad visual v0.4.1

Icono aprobado por el propietario: libro abierto, bocadillo EN, tonos violeta y coral. Se conserva la paleta y navegación interior. El nuevo símbolo se utiliza en la aplicación, launcher Android, ejecutable e instalador Windows, favicon y manifiesto web.
