# RE/SIO - Plataforma de Alojamiento

Plataforma moderna de gestión de reservas y alojamientos, construida con arquitectura modular y escalable.

## 🚀 Tech Stack

*   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
*   **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
*   **Base de Datos:** [Supabase](https://supabase.com/) (PostgreSQL)
*   **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
*   **Pagos:** MercadoPago SDK
*   **Arquitectura:** Clean Architecture (Domain-Driven Design)

## 🛠️ Instalación y Configuración

### 1. Prerrequisitos
*   Node.js 18+
*   pnpm (recomendado) o npm

### 2. Clonar e Instalar
```bash
git clone <repo-url>
cd resio-alojamientos
pnpm install
```

### 3. Variables de Entorno
Crea un archivo `.env.local` en la raíz del proyecto basándote en `.env.example` (si existe) o con las siguientes variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key # Solo para uso en servidor

# MercadoPago
NEXT_PUBLIC_MP_PUBLIC_KEY=your_mp_public_key
MP_ACCESS_TOKEN=your_mp_access_token
```
> Para más detalles sobre la configuración de base de datos, ver [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md).

### 4. Ejecutar en Desarrollo
```bash
pnpm dev
```
La aplicación estará disponible en `http://localhost:3000`.

## 📂 Estructura del Proyecto

El proyecto sigue una estructura estricta de **Clean Architecture**. Para entender dónde ubicar tu código, consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

*   `src/domain`: Reglas de negocio puras.
*   `src/application`: Casos de uso de la aplicación.
*   `src/infrastructure`: Implementaciones externas (DB, APIs).
*   `src/presentation`: Componentes React y Hooks.

## 🤝 Contribución

Por favor, asegúrate de leer `docs/ARCHITECTURE.md` antes de contribuir.
*   No usar "Barrel Files" (`index.ts` exports).
*   Respetar los principios SOLID.
*   Mantener la separación de capas.

## 📄 Licencia
Privado - Todos los derechos reservados.
