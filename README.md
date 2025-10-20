
# ACHS Servicios - Maqueta funcional (Next.js + Supabase + Vercel)

## 1) Preparar Supabase
1. Crea un proyecto en https://supabase.com y copia **URL** y **Anon Key**.
2. En la sección **SQL**, ejecuta en orden:
   - `sql/01_schema.sql`
   - `sql/02_rls.sql`
   - (opcional) `sql/03_seed.sql`
3. Crea usuarios de prueba (Auth → Users) o registra desde la web.
4. En `public.user_profiles` asocia `user_id` (uuid del usuario) con su `rut` y `rol` (trabajador/admin).

## 2) Variables de entorno
Copia `.env.local.example` a `.env.local` y completa:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_BUCKET_RECOMENDACIONES=recomendaciones
NEXT_PUBLIC_MAPA_URL=https://<TU_GITHUB_PAGES>/index.html
```

## 3) Ejecutar local
```
npm i
npm run dev
```
Abre http://localhost:3000

## 4) Deploy
- Sube el repo a **GitHub**.
- En **Vercel**, importa el repo → añade las mismas variables de entorno.
- Conecta Vercel con tu proyecto Supabase.

## Páginas
- `/auth/sign-in` y `/auth/sign-up`
- `/perfil`, `/higiene`, `/resultados`, `/citaciones`, `/mapa`, `/recomendaciones`
- `/admin` (búsqueda simple por RUT)

> Nota: Esta es una **maqueta**. Ajusta RLS/SQL según tus reglas finales y agrega middleware si quieres proteger rutas del lado del servidor.
