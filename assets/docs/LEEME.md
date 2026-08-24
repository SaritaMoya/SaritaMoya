# Documentos de transparencia

Aquí van los PDF que enlaza `transparencia.html`.

Nombres de archivo que la página ya espera (cámbialos si prefieres, pero
entonces corrige también el `href` correspondiente en `transparencia.html`):

| Archivo sugerido              | Documento                                  |
|-------------------------------|--------------------------------------------|
| `informe-anual-2025.pdf`      | Informe anual de actividades               |
| `estado-financiero-2025.pdf`  | Estado financiero del ejercicio            |
| `acta-constitucion.pdf`       | Acta de constitución de la fundación       |
| `estatutos.pdf`               | Estatutos vigentes                         |
| `acuerdo-ministerial.pdf`     | Acuerdo ministerial / personería jurídica  |

## Cómo activar un documento

En `transparencia.html`, cada documento es un `<li class="documento">`. Para
publicarlo basta con dos cambios, señalados con un comentario en el propio HTML:

1. Quitar la clase `esta-pendiente` del `<li>`.
2. Reemplazar el `<span class="documento__accion documento__accion--pendiente">`
   por el enlace que ya está comentado justo debajo, ajustando nombre, peso y fecha.

## Recomendaciones

- PDF de menos de 5 MB; si pesa más, comprímelo antes de subirlo.
- Tacha o cubre datos personales (cédulas, direcciones, teléfonos de terceros)
  antes de publicar cualquier documento.
- Mantén el año en el nombre del archivo: facilita archivar los de años anteriores.
