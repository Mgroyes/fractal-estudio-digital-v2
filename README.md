# Fractal Estudio Digital

Landing page de **Fractal Estudio Digital**, un estudio de diseño UX/UI, desarrollo web y soluciones digitales. Presenta los servicios, los proyectos y la forma de trabajo del estudio, y lleva a los visitantes a una conversación por WhatsApp.

**Sitio en producción:** https://fractal-estudio-digital-v2.vercel.app

## Contenido del sitio

Es una sola página, sin rutas. El menú se desplaza a cada sección mediante anclas:

| Sección | Ancla | Contenido |
| --- | --- | --- |
| Inicio | `#inicio` | Mensaje principal y llamadas a la acción |
| Lo que hacemos | – | Presentación breve del estudio |
| Servicios | `#servicios` | Diseño UX/UI, desarrollo web y soluciones digitales |
| Proyectos | `#proyectos` | Tres áreas de trabajo destacadas |
| Nosotros | `#nosotros` | Enfoque del estudio |
| Proceso | `#proceso` | Descubrimiento, estrategia y diseño, desarrollo, lanzamiento |
| Contacto | `#contacto` | Formulario y enlace directo a WhatsApp |

El diseño se adapta a escritorio, tableta y móvil, con menú desplegable en pantallas pequeñas. La animación de entrada se desactiva si el usuario prefiere movimiento reducido.

### Cómo funciona el formulario

No hay backend ni base de datos. Al enviar el formulario, el sitio abre WhatsApp en una pestaña nueva con los datos ya redactados, y es el visitante quien envía el mensaje desde allí.

## Tecnologías

- [Angular 22](https://angular.dev) con un componente standalone
- TypeScript 6
- CSS propio, sin framework
- [Font Awesome 7](https://fontawesome.com) para los iconos
- Google Fonts: DM Sans y Space Grotesk
- [Vitest](https://vitest.dev) para las pruebas
- Alojado en [Vercel](https://vercel.com)

## Puesta en marcha

Necesitas Node.js `^22.22.3`, `^24.15.0` o `>=26`, y npm.

```bash
git clone https://github.com/Mgroyes/fractal-estudio-digital-v2.git
cd fractal-estudio-digital-v2
npm ci
npm start
```

Abre http://localhost:4200. La página se recarga al guardar cambios.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run watch` | Compila en modo desarrollo con cada cambio |
| `npm test` | Ejecuta las pruebas |
| `npx prettier --write src` | Da formato al código |

> **Nota:** la prueba `should render title` falla porque todavía busca el título de la plantilla de Angular. Hay que actualizarla en `src/app/app.spec.ts`.

## Estructura

```text
├── public/
│   ├── favicon.ico
│   └── images/          # Logotipo y fotografías
├── src/
│   ├── index.html       # Título, descripción y etiquetas Open Graph
│   ├── main.ts          # Arranque de la aplicación
│   ├── styles.css       # Estilos globales y fuentes
│   └── app/
│       ├── app.ts       # Iconos, menú y envío a WhatsApp
│       ├── app.html     # Contenido de todas las secciones
│       ├── app.css      # Colores, diseño y adaptación a pantallas
│       ├── app.config.ts
│       └── app.spec.ts  # Pruebas
└── angular.json         # Configuración de compilación
```

## Qué editar

| Para cambiar | Archivo |
| --- | --- |
| Textos, servicios, proyectos y redes sociales | `src/app/app.html` |
| Número de WhatsApp | `whatsappNumber` en `src/app/app.ts` **y** el enlace del pie de página en `src/app/app.html` |
| Mensajes predefinidos de WhatsApp | `contactWhatsApp()` y `sendMessage()` en `src/app/app.ts` |
| Colores | Variables de `:host` en `src/app/app.css`; algunos valores se repiten en `src/styles.css` |
| Imágenes | `public/images/` |
| Título y descripción para buscadores y redes | `src/index.html` |

Para usar un icono nuevo, impórtalo en `src/app/app.ts` y decláralo como propiedad de la clase `App`.

## Despliegue

El sitio es estático y no necesita variables de entorno. `npm run build` deja los archivos listos para publicar en:

```text
dist/fractal-estudio-digital-v2/browser
```

La compilación descarga las fuentes de Google, así que requiere conexión a internet. Falla si el paquete inicial supera 1 MB o si los estilos de un componente superan 25 kB.

## Autor

Miguel Rodríguez Yepes: [GitHub](https://github.com/Mgroyes) · [LinkedIn](https://www.linkedin.com/in/miguel-rodr%C3%ADguez-yepes-9715362b4/) · [Behance](https://www.behance.net/miguelrodrigu)
