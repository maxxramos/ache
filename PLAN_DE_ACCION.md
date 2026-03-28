# PLAN DE ACCIÓN — Ache Estética Web Demo

---

## Prompt de contexto para Copilot

Eres un desarrollador frontend experto en la creación de sitios web modernos, minimalistas y 100% responsive.
Tu tarea es construir una **landing page demo** para **Ache Estética**, un centro de estética ubicado en Montevideo, Uruguay, administrado por Lucía López.

El proyecto de referencia se encuentra en `EJEMPLO/lumierCosmetologia-main/` y su estructura, nomenclatura CSS, sistema responsive y estilo visual **deben tomarse como base directa**. No modificar ningún archivo dentro de `/EJEMPLO/`.

**Stack:** HTML5, CSS3, JavaScript vanilla (sin frameworks ni librerías externas, excepto Google Fonts y Font Awesome vía CDN).

**Paleta de colores:**
- Principal: `#E6E6E4` (fondo claro)
- Secundario: `#3C3A3D` (texto oscuro / acentos)
- Blanco: `#FFFFFF`

El resultado debe ser un único archivo `index.html` acompañado de `styles.css` y `script.js`, alojados en la raíz del workspace. Las imágenes se consumen desde `img/`.

---

## Fases de desarrollo

### Fase 1 — Análisis y estructura base
- [ ] Leer y estudiar a fondo el proyecto ejemplo (`index.html`, `styles.css`, `script.js` de Lumier) para extraer patrones responsive, variables CSS, breakpoints y componentes reutilizables.
- [ ] Definir la arquitectura de archivos:
  - `index.html`
  - `styles.css`
  - `script.js`
- [ ] Declarar variables CSS (`--color-primary`, `--color-secondary`, fuentes, etc.) alineadas con la paleta indicada.

---

### Fase 2 — NavBar
- [ ] Logo a la izquierda (`img/logo.png`).
- [ ] Links de navegación a la derecha: Inicio · Servicios · Nosotros · Contacto.
- [ ] En mobile: botón hamburguesa (☰) con menú desplegable toggle, completamente responsive.
- [ ] Scroll-fix: navbar con sombra sutil al hacer scroll (JS).

---

### Fase 3 — Sección Hero / Inicio
- [ ] Layout de dos columnas: texto a la izquierda, imagen a la derecha (`img/home.png`).
- [ ] Título: **Ache estética**.
- [ ] Slogan: *"Tu transformación comienza con una consulta y un plan hecho a tu medida."*
- [ ] Botón CTA que dirige a `#contacto`.
- [ ] En mobile: columna única, imagen debajo del texto.

---

### Fase 4 — Sección Servicios
- [ ] Grid de 4 cards: Depilación definitiva · Mesoterapia capilar · Cosmetología integral · Maquillaje profesional.
- [ ] Cada card muestra: **icono** (Font Awesome) + **título** + **descripción corta**.
- [ ] Al hacer click en una card → se abre un **modal/popup** con:
  - Información extendida del servicio (generada por Copilot, coherente y profesional).
  - Botón **"Reservar"** con los siguientes destinos:
    - Depilación definitiva → `https://ache.skedu.com/ache/s/3a55341d-dfad-4128-ab56-5edd8f528cf3`
    - Mesoterapia capilar → `https://ache.skedu.com/ache/s/2d3aa5d4-5452-485d-9848-e91db2dd2be4`
    - Cosmetología integral → `https://ache.skedu.com/ache/s/d7a9e425-0ab1-4ca6-9983-63cdb92e82ea`
    - Maquillaje profesional → WhatsApp (`https://wa.me/59891992065`)
- [ ] Modal 100% responsive (no desbordamiento de texto en mobile).
- [ ] Cerrar modal: botón ✕ + click fuera del modal.

---

### Fase 5 — Sección Nosotros
- [ ] Foto de Lucía (`img/lu.png`) integrada de forma estética.
- [ ] Nombre destacado: **Lucía López**.
- [ ] Texto institucional completo (copy provisto en `CONTEXT.md`).
- [ ] Layout desktop: imagen + texto en paralelo. Mobile: columna única.

---

### Fase 6 — Sección Contacto
- [ ] Datos de contacto con íconos Font Awesome:
  - 📞 Llamadas: 091 992 065
  - 💬 WhatsApp: 091 992 065 (link directo `wa.me`)
  - 📸 Instagram: [@ache.estetica](https://www.instagram.com/ache.estetica/)
  - 🌐 Agenda Web: [ache.skedu.com](https://ache.skedu.com/)
  - 📍 Dirección: José Germán Araújo 1293, 11100 Montevideo
- [ ] Tabla o lista de **horarios de atención** (lunes a sábado con horarios, domingo cerrado).
- [ ] **Mapa de Google Maps** embebido con iframe apuntando a la ubicación de Ache Estética.
- [ ] Layout responsive: info + mapa en columnas (desktop), apilados (mobile).

---

### Fase 7 — Footer
- [ ] Columna izquierda: logo + nombre de la empresa + slogan.
- [ ] Columna derecha: links de navegación internos (Inicio, Servicios, Nosotros, Contacto).
- [ ] Línea inferior centrada con copyright.
- [ ] Totalmente centrado y prolijo en todos los tamaños.

---

### Fase 8 — Botón flotante WhatsApp
- [ ] Botón circular fijo en esquina inferior derecha (igual al del ejemplo Lumier).
- [ ] Ícono de WhatsApp (Font Awesome).
- [ ] Link directo: `https://wa.me/59891992065`
- [ ] Animación suave de entrada (CSS).

---

### Fase 9 — Animaciones y polish
- [ ] Efecto **reveal on scroll** (Intersection Observer, igual al ejemplo) en todas las secciones.
- [ ] Hover effects en cards y botones.
- [ ] Transiciones suaves entre estados.
- [ ] Navbar con comportamiento de scroll (transparente → con fondo).

---

### Fase 10 — QA Responsive & revisión final
- [ ] Validar breakpoints: mobile (< 768px), tablet (768–1024px), desktop (> 1024px).
- [ ] Verificar que todos los textos sean legibles y no se superpongan en mobile.
- [ ] Verificar pop-ups en mobile (scroll interno si el contenido es largo).
- [ ] Revisar paddings y márgenes en todas las secciones.
- [ ] Verificar todos los links externos e internos.
- [ ] Confirmar que las imágenes no se distorsionen en ningún viewport.

---

## Notas generales
- Copiar la arquitectura responsive del ejemplo Lumier como referencia directa.
- Usar `scroll-behavior: smooth` global en el CSS.
- Las fuentes recomendadas son **Cormorant Garamond** (títulos) e **Inter** (cuerpo), igual que el ejemplo.
- Toda la generación de contenido (descripciones de servicios, textos de popups) debe ser coherente con el rubro de estética y el tono de la marca Ache.
