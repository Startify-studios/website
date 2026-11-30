# Startify — Sitio web

Landing de Startify construida con **Next.js 16** (App Router) y **TypeScript**, siguiendo el territorio de marca *Dynamic Catalyst & Growth*. Incluye agenda de citas conectada a Google Calendar, con enlace de Google Meet automático.

## Comandos

```bash
npm install
npm run dev     # desarrollo en http://localhost:3000
npm run build   # build de producción
npm run start   # sirve el build
```

## Estructura

- `app/layout.tsx` — fuentes (Plus Jakarta Sans y JetBrains Mono), metadatos, Open Graph y favicons del web kit.
- `app/page.tsx` — la landing: hero, servicios, rol, proceso y banda final con el calendario de citas.
- `app/globals.css` — tokens de marca y estilos (responsive, calendario y animaciones con `prefers-reduced-motion`).
- `app/terminos-y-condiciones/` y `app/politica-de-privacidad/` — páginas legales.
- `app/api/availability/` — consulta los horarios libres de un día en Google Calendar.
- `app/api/booking/` — valida la cita, revisa que el horario siga libre y crea el evento con Google Meet.
- `components/BookingCalendar.tsx` — calendario de mes con selección de día, hora y datos.
- `components/SiteHeader.tsx`, `components/SiteFooter.tsx`, `components/LegalPage.tsx` — encabezado, pie y plantilla de páginas legales.
- `components/SmoothAnchor.tsx` — enlace de anclaje con desplazamiento suave.
- `lib/schedule.ts` — reglas de la agenda (días, horas y zona horaria).
- `lib/google.ts` — cliente de Google Calendar (solo servidor).
- `public/` — favicons, imágenes Open Graph y `brand/` (isotipo y wordmark).

## Agenda y Google Meet

### Reglas actuales

Las reglas están en `lib/schedule.ts`:

- Días hábiles (lunes a viernes), a partir de mañana, durante los próximos 30 días.
- Citas de una hora, de 9:00 a 16:00 (hora de Colombia, UTC-05:00).

### Configuración

1. **Crear las credenciales en Google Cloud.** En el proyecto, habilita **Google Calendar API** y crea un ID de cliente OAuth de tipo **Aplicación web**. Agrega como URI de redireccionamiento autorizado `https://developers.google.com/oauthplayground`.
2. **Configurar la pantalla de consentimiento.** Agrega el permiso `https://www.googleapis.com/auth/calendar`. Si la app es externa, agrega tu correo como usuario de prueba o publica la app para que el token no caduque cada 7 días.
3. **Obtener el refresh token.** En el OAuth Playground, configura tus credenciales propias, autoriza el permiso de Calendar con la cuenta que tiene el calendario e intercambia el código por tokens. Copia el `refresh_token`.
4. **Crear `.env.local`.** Copia `.env.example` a `.env.local` y completa `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` y `GOOGLE_CALENDAR_ID` (por defecto `primary`).
5. **Probar.** Ejecuta `npm run dev`, abre `/#diagnostico`, elige un día y una hora, y confirma. Debe aparecer el evento con enlace de Meet en tu Google Calendar.

`.env.local` no se sube al repositorio. Los mismos valores se configuran en el panel del hosting para producción.

### Cómo funciona

- `GET /api/availability?date=AAAA-MM-DD` consulta los bloques ocupados con `freeBusy` y devuelve las horas con `free: true/false`.
- `POST /api/booking` vuelve a revisar que la hora siga libre, crea el evento con `conferenceData` (Google Meet) e invita al visitante. Si la hora ya se ocupó, responde 409.
- La confirmación se guarda en `localStorage` para que sobreviva a recargas de la página.

### Liberar o mover una cita

Elimina o cambia el evento en Google Calendar. El calendario de la web se actualiza en cuanto se vuelve a consultar.