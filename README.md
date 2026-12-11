# Parroquia San Gregorio Magno – Mangomarca

Sitio web pastoral y centro de gestión comunitaria para la **Parroquia San Gregorio Magno – Mangomarca** (Diócesis de Chosica · Vicaría III, San Juan de Lurigancho, Lima – Perú), construida con **React + Vite + Tailwind CSS**, **Supabase (PostgreSQL + RLS + Auth)** y despliegue automático en **GitHub Pages**.

## 1. Configuración en Supabase (Paso a paso)

1. Abre tu proyecto en Supabase → **SQL Editor**.
2. Ejecuta primero el contenido de `supabase/01_schema_y_seguridad.sql` (crea las tablas con políticas **Row Level Security** para que cualquier feligrés pueda consultar horarios/eventos y enviar trámites sin login, mientras que la lectura de datos personales y edición quedan protegidas).
3. Ejecuta luego `supabase/02_seed_sgm.sql` (carga el estado inicial, horarios referenciales, eventos y jornadas de Mangomarca).
4. En Supabase → **Authentication → Users → Add user**, crea la cuenta de correo y contraseña para Secretaría / Encargado / Párroco.

## 2. Variables de entorno locales (`.env`)

Copia `.env.example` como `.env` y coloca tus credenciales (Project Settings → API):

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-publica-anon
```

> Si no defines `.env`, el sitio activa automáticamente un **respaldo local en el navegador** para que la vista previa nunca se rompa.

## 3. Despliegue automático en GitHub Pages (`anthony-gamio/SGM`)

1. En GitHub → **Settings → Secrets and variables → Actions**, crea dos *Repository secrets*:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
2. En GitHub → **Settings → Pages → Build and deployment**, elige **Source: GitHub Actions**.
3. Cada `git push` a la rama `main` ejecutará `.github/workflows/deploy.yml` y publicará el sitio en:
   `https://anthony-gamio.github.io/SGM/`

## 4. Comandos locales

```bash
npm install
npm run dev
npm run build
```
