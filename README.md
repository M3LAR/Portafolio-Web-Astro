<p align="center">
  <img src="public/favicon.svg" width="64" height="64" alt="Logotipo del portfolio">
</p>

# Portfolio técnico

Portfolio personal de proyectos y tecnologías, construido con Astro. Estático, sin frameworks de UI en el cliente y con los datos separados de la presentación: los proyectos se editan en un único JSON y las tecnologías se generan a partir de ellos.

El sitio está pensado para que reclutadores y equipos técnicos puedan revisar qué se ha construido y con qué herramientas, como complemento a LinkedIn y al CV.

## Stack

- [Astro](https://astro.build/) 5 como generador de sitio estático
- CSS nativo con tokens de diseño (sin Tailwind ni frameworks CSS)
- TypeScript para la lógica de agregación de datos
- Datos en JSON para los proyectos

## Requisitos

- Node.js 20.3 o superior (recomendado 22 LTS)
- npm 10 o superior

## Puesta en marcha

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo con recarga en caliente
npm run dev
```

La web queda disponible en `http://localhost:4321`. Si el puerto está ocupado, Astro usa el siguiente libre e indica la URL en la terminal.

```bash
# Compilar la versión de producción (genera dist/)
npm run build

# Servir localmente el resultado compilado
npm run preview
```

El contenido de `dist/` es estático y puede desplegarse en cualquier hosting de sitios estáticos (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.) sin configuración adicional.

## Estructura del proyecto

```text
src/
├── components/          Componentes de sección y tarjetas
│   ├── Header.astro
│   ├── HeroSection.astro
│   ├── TechSection.astro
│   ├── ProjectsSection.astro
│   ├── ProjectCard.astro
│   └── ContactSection.astro
├── data/
│   └── projects.json    Fuente única de los proyectos
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro      Página principal y datos del perfil
├── styles/
│   └── global.css       Tokens y estilos base
└── utils/
    └── technologies.ts  Agregación y orden de tecnologías

public/
├── img/                 Imágenes de los proyectos
└── tech/                Iconos de las tecnologías
```

## Editar el contenido

### Datos del perfil

Nombre, especialidad, descripción, stack principal, GitHub, LinkedIn y correo se editan en el objeto `profile` de `src/pages/index.astro`. Ese objeto alimenta el header, la presentación y la sección de contacto.

### Proyectos

Todos los proyectos viven en `src/data/projects.json`. **El primer elemento del array es el proyecto destacado** y se muestra a doble anchura; el resto se reparte en la retícula de tarjetas.

| Campo | Tipo | Descripción |
|---|---|---|
| `name` | string | Nombre del proyecto |
| `description` | string | Resumen breve de qué hace |
| `technologies` | string[] | Tecnologías utilizadas |
| `image` | string | Ruta a la imagen, por ejemplo `/img/proyecto.jpg` |
| `url` | string (opcional) | Demo o página del proyecto |
| `github` | string (opcional) | Repositorio. Si se omite, no se muestra el enlace |
| `chrome` | string (opcional) | Enlace a la extensión en Chrome Web Store |
| `firefox` | string (opcional) | Enlace a la extensión en Firefox Add-ons |

Ejemplo:

```json
{
  "name": "Proyecto de ejemplo",
  "description": "Descripción breve del proyecto y sus funcionalidades principales.",
  "technologies": ["Java", "Spring Boot", "PostgreSQL"],
  "image": "/img/proyecto.jpg",
  "url": "https://ejemplo.com",
  "github": "https://github.com/usuario/proyecto"
}
```

Para extensiones de navegador sin repositorio público se pueden usar `chrome` y `firefox` en lugar de `github`.

Las imágenes se colocan en `public/img/`. Se recomienda 16:9 para el proyecto destacado y al menos 1200 px de ancho; el resto de tarjetas recorta con `object-fit: cover`.

### Tecnologías

No hay una lista independiente de tecnologías. `src/utils/technologies.ts` recorre `projects.json`, cuenta en cuántos proyectos aparece cada tecnología y genera la sección ordenada de mayor a menor frecuencia. Si dos tecnologías empatan, se ordenan alfabéticamente.

Cada tecnología necesita su icono en `public/tech/`, con el nombre convertido a slug:

| Nombre en el JSON | Archivo requerido |
|---|---|
| `Java` | `public/tech/java.svg` |
| `Spring Boot` | `public/tech/spring-boot.svg` |
| `PostgreSQL` | `public/tech/postgresql.svg` |
| `JavaScript` | `public/tech/javascript.svg` |

La conversión pasa a minúsculas, elimina acentos y sustituye cualquier secuencia de caracteres no alfanuméricos por un guion. Si añades una tecnología nueva sin icono, aparecerá un icono roto en la sección.

> [!NOTE]
> El campo `stack` del perfil es texto libre y no se deriva del JSON. Es intencionadamente manual: refleja lo que se usa ahora, no lo que aparece en los proyectos publicados.

## Accesibilidad y rendimiento

- HTML estático: la página no necesita JavaScript para mostrarse. El único script atiende el cierre de tooltips con `Escape`.
- Tooltips de tecnologías accesibles por teclado mediante foco y `aria-describedby`.
- Enlace de salto al contenido, jerarquía de encabezados y `scroll-margin` para la cabecera fija.
- Foco visible, contraste revisado en textos y controles, y respeto a `prefers-reduced-motion`.
- Imágenes con dimensiones declaradas y carga diferida salvo el proyecto destacado.

## Créditos

Proyecto desarrollado utilizando el arnés de [OpenCode](https://opencode.ai) y los modelos **DeepSeek V4.1 Flash 1017** y **Gemini 4 Argon**.
