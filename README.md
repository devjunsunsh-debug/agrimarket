[GUIA_SUBIR_CODIGO.md](https://github.com/user-attachments/files/35557045/GUIA_SUBIR_CODIGO.md)
# Cómo subir el MVP al repositorio (commits de cada integrante)

Repositorio: https://github.com/devjunsunsh-debug/agrimarket
El MVP vive en la carpeta **`app/`** del repositorio. La maquetación HTML de la Actividad 2 sigue en la raíz, así que su enlace de GitHub Pages no cambia.

Hay **3 paquetes** y van **en este orden**. Cada persona descomprime su paquete **encima** de su copia del repositorio, de modo que la carpeta `app` del paquete quede dentro del repositorio.

| Paso | Quién | Rama | Paquete | Qué contiene |
|---|---|---|---|---|
| 1 | Camilo | `main` | `1_camilo_base_main` | Proyecto Vite + React + TS, tokens del UI Kit, tipos, servicios (Supabase y respaldo local), hooks, componentes, rutas, SQL de Supabase. Las pantallas quedan "en construcción". |
| 2 | Camilo | `camilo` → `main` | `2_camilo_rama_camilo` | Pantallas del consumidor: inicio de sesión, catálogo, detalle, solicitar compra y mis solicitudes. |
| 3 | Carlos | `carlos` → `main` | `3_carlos_rama_carlos` | Pantallas del productor (panel y solicitudes recibidas), reglas del productor y las 30 pruebas unitarias. |

> Antes del paso 3, Camilo invita a Carlos como colaborador: en GitHub, *Settings → Collaborators → Add people*. Carlos acepta la invitación desde su correo.

---

## Paso 1 · Camilo sube la base a `main`

```bash
git clone https://github.com/devjunsunsh-debug/agrimarket.git
cd agrimarket
# copia aquí la carpeta app/ del paquete 1_camilo_base_main
git add app
git commit -m "feat: estructura base del MVP (Vite + React + TS), tokens del UI Kit, servicios y Supabase"
git push origin main
```

## Paso 2 · Camilo trabaja en su rama `camilo`

```bash
git checkout -b camilo
# copia encima la carpeta app/ del paquete 2_camilo_rama_camilo (reemplaza archivos)
git add app
git commit -m "feat(consumidor): catálogo con filtros, detalle, solicitud de compra y mis solicitudes"
git push -u origin camilo
```

En GitHub: **Compare & pull request** → **Create pull request** → **Merge pull request**.

## Paso 3 · Carlos trabaja en su rama `carlos` (después del paso 2)

```bash
git clone https://github.com/devjunsunsh-debug/agrimarket.git
cd agrimarket
git checkout -b carlos
# copia encima la carpeta app/ del paquete 3_carlos_rama_carlos
git add app
git commit -m "feat(productor): panel y gestión de solicitudes; pruebas unitarias con Vitest"
git push -u origin carlos
```

En GitHub: **Compare & pull request** → **Create pull request** → **Merge pull request**.

Cada vez que algo llega a `main`, Vercel publica la nueva versión del sitio automáticamente.

---

### Si alguno no tiene Git instalado (alternativa por la web de GitHub)

1. Abran el repositorio → botón **Add file → Upload files**.
2. Arrastren la carpeta `app` del paquete. Si GitHub no muestra los archivos que empiezan por punto (`.env.production`, `.gitignore`), súbanlos aparte, dentro de `app/`.
3. Abajo, en **Commit changes**:
   - Paso 1: «Commit directly to the main branch».
   - Pasos 2 y 3: «**Create a new branch**», con el nombre `camilo` o `carlos`, y luego **Propose changes → Create pull request → Merge**.

El commit queda a nombre de quien tenga la sesión iniciada en GitHub. Por eso cada uno debe subir su propio paquete.

### Probar en el computador (opcional)

```bash
cd app
npm install
npm run dev   # abre http://localhost:5173
npm test      # 30 pruebas unitarias
```
