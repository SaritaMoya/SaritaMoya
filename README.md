# Fundación Sarita Moya — Sitio Web Oficial

Sitio web oficial y portal institucional de la **Fundación Sarita Moya** (Quito, Ecuador), desarrollado como **Proyecto de Vinculación con la Sociedad** por estudiantes de la carrera de **Tecnología Superior en Desarrollo de Software** del **Instituto Superior Tecnológico Mayor Pedro Traversari (ISTPET)**.

El proyecto cuenta con una dirección de arte editorial de alta gama, tipografía serif de gran escala (*Newsreader*), cuerpo de lectura neutro (*Public Sans*), paleta cromática basada en el magenta institucional (`#8C1D4E`) y terracota cálida (`#C2603F`), animaciones fluidas con **anime.js v4** y una navegación multipágina completa y accesible.

---

## 👥 Créditos del Proyecto

### Institución Académica
* **Instituto Superior Tecnológico Mayor Pedro Traversari (ISTPET)**
* **Carrera:** Tecnología Superior en Desarrollo de Software
* **Nivel:** Segundo Semestre

### Docente Tutor / Coordinador
* **Ing. Josué Miño**

### Equipo de Desarrollo (Estudiantes)
* **Jairo Alexander**
* **Kevin Ariel Torres Piuri**
* **Joseph Andres Baño Naranjo**

---

## 📁 Estructura del Sitio Web

```text
SaritaMoya/
├── assets/
│   ├── css/
│   │   └── styles.css              # Hoja de estilos global (tokens, layout, responsive, componentes)
│   ├── js/
│   │   ├── main.js                 # Lógica base (menú móvil, barra fija, FAQ, año dinámico)
│   │   └── animations.js           # Capa de animación con anime.js v4 (módulo ES y observadores)
│   ├── docs/                       # Documentos institucionales PDF (ver assets/docs/LEEME.md)
│   └── images/                     # Fotografías optimizadas (.webp servido, .jpeg original)
├── index.html                      # Portada principal y resumen editorial
├── nosotros.html                   # Historia, biografía de Sarita Moya, misión, visión y pilares
├── programas.html                  # Las 4 áreas de acción, cifras de impacto y testimonios
├── valores.html                    # Manifiesto moral, análisis de valores y decálogo ético
├── transparencia.html              # Rendición de cuentas, datos legales y estados financieros
├── contacto.html                   # Canales directos (WhatsApp temático, teléfonos, correos y FAQ)
├── fundacion-sarita-moya-netlify.zip # Archivo comprimido listo para despliegue
├── .gitignore
└── README.md                       # Documentación técnica del proyecto
```

---

## 📄 Descripción de las Páginas

1. **[index.html](index.html) — Inicio:**
   - Presentación de la fundación con tipografía de portada animada palabra por palabra.
   - Resumen institucional de ¿Quiénes somos?, Misión, Visión y Valores.
   - Fichas de los 4 programas principales y enlaces directos a las páginas dedicadas.
   - Cita de reflexión con fondo oscuro y llamada a la acción final.

2. **[nosotros.html](nosotros.html) — Nosotros:**
   - Reseña biográfica y legado humano de Sarita Moya con fotografía histórica.
   - Misión y Visión extendidas con íconos vectoriales SVG.
   - 4 Pilares Institucionales: *Dignidad Humana*, *Presencia en Territorio*, *Vinculación Académica* y *Cuentas Claras*.
   - Línea de tiempo cronológica con hitos de la fundación.

3. **[programas.html](programas.html) — Programas y Servicios:**
   - 4 Módulos detallados con fotografías en alta definición: *Salud y Bienestar*, *Ayuda Humanitaria*, *Educación y Desarrollo*, y *Voluntariado / Vinculación Universitaria*.
   - Cifras de impacto comunitario (+1,200 atenciones médicas, +850 kits de alimentos, +40 talleres).
   - Testimonios reales de beneficiarios y líderes comunitarios de Quito.

4. **[valores.html](valores.html) — Valores y Manifiesto:**
   - Manifiesto institucional enmarcado en bloque editorial.
   - Profundización teórica y práctica de los 4 valores rectores: *Nobleza*, *Compromiso*, *Solidaridad* y *Transparencia*.
   - Decálogo ético y código de honor para voluntarios y servidores de la fundación.

5. **[transparencia.html](transparencia.html) — Transparencia:**
   - Ficha de datos legales (Razón social, RUC, acuerdo ministerial, representante legal).
   - Repositorio de documentos públicos descargables (Estatutos, informes anuales, estados financieros).
   - Rendición de cuentas gráfica sobre el destino de las aportaciones recibidas.

6. **[contacto.html](contacto.html) — Canales Directos:**
   - Tarjeta destacada de WhatsApp con botones preconfigurados por tema (Voluntariado, Donaciones, Brigadas médicas, Consulta general).
   - Directorio de líneas telefónicas directas (móviles y convencional de Quito).
   - Correos electrónicos oficiales por departamento con enlaces `mailto:` configurados.
   - Información de sede, horarios y acordeón interactivo de Preguntas Frecuentes (FAQ).

---

## 🎨 Sistema de Diseño

| Token | Valor | Uso en la Interfaz |
| :--- | :--- | :--- |
| `--fondo` | `#FFFFFF` | Fondo principal y base de la barra de navegación |
| `--superficie` | `#F4F4F5` | Fondos secundarios, tarjetas, línea de tiempo y pie de página |
| `--papel` | `#FFFFFF` | Contenedores y tarjetas elevadas |
| `--tinta` | `#1F1D1C` | Tipografía principal, títulos y fondos de citas |
| `--tinta-suave` | `#63605D` | Texto secundario, epígrafes y metadatos |
| `--magenta` | `#8C1D4E` | Color identitario primario, botones sólidos, acentos de marca |
| `--magenta-hondo` | `#6B1039` | Estados hover y énfasis de botones |
| `--terracota` | `#C2603F` | Acento secundario, numeración de secciones e íconos |
| `--linea` | `#E4E2E0` | Bordes divisorios y reglas horizontales |

### Tipografía
* **Títulos y Citas:** *Newsreader* (Google Fonts) — Serif clásica con proporciones amplias y gran elegancia editorial.
* **Cuerpo y Controles:** *Public Sans* (Google Fonts) — Sans-serif neutra, geométrica y altamente legible en pantallas.

---

## ⚡ Animaciones y Rendimiento (anime.js v4)

El archivo `assets/js/animations.js` aplica interactividad fluida mediante **anime.js v4**:
* **Entrada de Portada:** Línea de tiempo (`createTimeline`) que coordina el titular palabra por palabra (`[data-split]`), epígrafe, entrada de imágenes y botones con rebote elástico.
* **Revelado al Scroll (`onScroll`):** Cada sección y tarjeta aparece de manera escalonada a medida que entra en el campo de visión.
* **Botones Magnéticos:** Efecto interactivo con puntero fino (`pointermove`).
* **Topbar Frosted Glass:** Barra superior con desenfoque de fondo (`backdrop-filter: blur(16px)`) con posición fija permanente y sombra suave al desplazar.
* **Degradación Elegante:** Si la librería no está disponible o el usuario tiene activado `prefers-reduced-motion`, el contenido se visualiza completo y accesible de forma inmediata sin retrasos.

---

## 🖼️ Optimización de Imágenes

Cada fotografía se encuentra convertida al formato moderno **WebP** y se sirve mediante la etiqueta HTML5 `<picture>`, manteniendo el archivo JPEG original como respaldo:

```html
<picture>
  <source srcset="assets/images/salud.webp" type="image/webp">
  <img src="assets/images/salud.jpeg" alt="Jornada médica" width="900" height="1200" loading="lazy">
</picture>
```

---

## 🚀 Cómo Ejecutar el Proyecto en Local

Dado que el proyecto utiliza módulos ES (`<script type="module">`), se requiere ejecutarlo a través de un servidor HTTP local:

### Opción 1: Con Python (Recomendado)
```bash
# Dentro de la carpeta del proyecto:
python3 -m http.server 8080
```
Luego, abrir en el navegador: [http://localhost:8080](http://localhost:8080).

### Opción 2: Con Node.js
```bash
npx serve .
```

### Opción 3: Con VS Code
* Abrir la carpeta en Visual Studio Code.
* Instalar la extensión **Live Server**.
* Hacer clic derecho en `index.html` → **Open with Live Server**.

## 🔍 Arquitectura SEO y Trazado de Conversiones (Analytics)

El sitio cuenta con una implementación integral de **SEO Técnico, SEO On-Page, SEO Local y Medición de Eventos**:

### 1. SEO Técnico y Rastreabilidad
* **`sitemap.xml`:** Mapa del sitio estandarizado con indexación de páginas y extensiones para **Google Imágenes** (`<image:image>`).
* **`robots.txt`:** Instrucciones optimizadas para Googlebot, Bingbot y rastreadores web con enlace al sitemap.
* **`site.webmanifest`:** Configuración PWA para identificación como aplicación móvil en motores de búsqueda.
* **URLs Canónicas (`rel="canonical"`):** Evita contenido duplicado en todas las subpáginas.
* **Metadatos Open Graph & Twitter Cards:** Vistas previas enriquecidas al compartir enlaces en WhatsApp, Facebook, LinkedIn y X (Twitter).
* **SEO Local (Quito, Ecuador):** Etiquetas `geo.region`, `geo.placename`, `geo.position` y coordenadas `ICBM`.

### 2. Datos Estructurados Schema.org (JSON-LD)
* **Portada (`index.html`):** Entidad `NGO` / `NonprofitOrganization` con datos de contacto, logo, slogan y áreas de conocimiento + esquema `WebSite`.
* **Nosotros (`nosotros.html`):** Esquema `AboutPage`, `BreadcrumbList` y entidad `Person` para el legado histórico.
* **Programas (`programas.html`):** Esquema `CollectionPage`, `BreadcrumbList` e `ItemList` detallando los 4 programas sociales.
* **Valores (`valores.html`):** Esquema `WebPage` y `BreadcrumbList`.
* **Transparencia (`transparencia.html`):** Esquema `WebPage`, `BreadcrumbList` y datos jurídicos.
* **Contacto (`contacto.html`):** Esquema `ContactPage`, `BreadcrumbList` y **`FAQPage`** para activación de preguntas frecuentes en los resultados enriquecidos (Rich Snippets) de Google.

### 3. Sistema de Trazado y Analítica (`assets/js/tracker.js`)
Módulo ligero en JavaScript que rastrea automáticamente eventos clave sin ralentizar la carga:
* **Generación de Leads WhatsApp:** Captura clics identificando el tema consultado (*Voluntariado, Donaciones, Brigadas, Información General*).
* **Canales de Contacto Directo:** Trazado de clics en números telefónicos (`tel:`) y correos electrónicos (`mailto:`).
* **Descarga de Documentos:** Trazado de clics en archivos PDF en la sección de Transparencia.
* **Interacción con FAQ:** Mide qué preguntas frecuentes son abiertas para conocer las principales dudas ciudadanas.
* **Profundidad de Scroll (Scroll Depth):** Hitos al 25%, 50%, 75% y 90% de lectura.
* **Tiempo de Permanencia:** Registros de lectura activa a los 15s, 30s, 60s y 120s.
* **Compatibilidad Universal:** Listo para **Google Analytics 4** (`gtag`) y **Google Tag Manager** (`dataLayer`), con consola interactiva `[Trazado SEO]` para pruebas locales.

---

## 🌐 Despliegue en Producción

El proyecto es 100% estático (HTML5, CSS3, Vanilla JS) y puede ser desplegado de forma instantánea en cualquier plataforma:

* **Netlify:** Arrastrar el archivo `fundacion-sarita-moya-netlify.zip` en [app.netlify.com/drop](https://app.netlify.com/drop) o vincular el repositorio de GitHub.
* **GitHub Pages:** En el repositorio ir a *Settings* → *Pages* → *Branch: main* → *Folder: / (root)*.
* **Vercel / Cloudflare Pages:** Importar directamente desde el repositorio Git.

---

© 2026 **Fundación Sarita Moya** · Quito, Ecuador.  
Desarrollado como proyecto de vinculación con la comunidad por estudiantes de la carrera de **Tecnología Superior en Desarrollo de Software** — **ISTPET**.
