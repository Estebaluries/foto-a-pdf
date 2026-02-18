# Changelog - Foto a PDF

Documentación de todos los cambios y mejoras del proyecto.

---

## [v0.0.1] - 2026-02-17

### Estado Inicial
- ✅ Interfaz HTML básica con input para seleccionar múltiples imágenes
- ✅ Funcionalidad de conversión de fotos a PDF
- ✅ Escalado automático de imágenes para ajustarse a la página PDF
- ✅ Centrado de imágenes en la página
- ✅ Soporte para múltiples imágenes (una por página)
- ✅ Descarga del PDF con nombre "documento_completo.pdf"

### Librerías Incluidas
- jsPDF - Generación de documentos PDF
- jszip - Compresión de archivos (para futuras mejoras)
- FileSaver - Descarga de archivos en navegador

### Archivos del Proyecto
```
│
├── index.html          # Interfaz principal
├── app.js              # Lógica de conversión de imágenes a PDF
├── styles.css          # Estilos CSS
├── CHANGELOG.md        # Este archivo - Documentación de cambios
│
└── libs/               # Librerías externas
    ├── FileSaver.min.js
    ├── jspdf.umd.min.js
    └── jszip.min.js
```

---

## Próximas Mejoras Planeadas

- [ ] Permitir cambiar el nombre del archivo PDF antes de descargar
- [ ] Opción para ajustar la calidad de las imágenes
- [ ] Soporte para arrastrar y soltar imágenes (drag & drop)
- [ ] Vista previa de las imágenes antes de convertir
- [ ] Opción de orientación (vertical/horizontal) por página
- [ ] Descarga múltiple de PDFs (uno por imagen)

---

## Notas de Desarrollo

**Última modificación:** 2026-02-17  
**Versión actual:** 0.0.1  
**Estado:** MVP funcional
