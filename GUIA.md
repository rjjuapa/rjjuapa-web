# Guía para poner tu web en rjjuapa.link (desde cero)

## 1. Las tres piezas de una web

Una web necesita tres cosas, y solo te falta una:

| Pieza | ¿Qué es? | Ejemplo de la vida real | ¿La tienes? |
|---|---|---|---|
| **Dominio** | El nombre, `rjjuapa.link` | La dirección postal de tu casa | ✅ Sí |
| **Contenido** | Los archivos de la web: páginas, textos, fotos | Los muebles de la casa | ✅ Sí, está en esta carpeta |
| **Alojamiento (hosting)** | Un ordenador encendido siempre que entrega tu web a quien la visite | El terreno donde está la casa | ❌ Falta |

Para el alojamiento usaremos **GitHub Pages**, que es **gratis** para webs como esta. Lo único que
seguirás pagando es la renovación anual del dominio (lo que ya pagas).

Al final conectaremos las piezas con el **DNS**: es la "agenda" de internet que dice "cuando alguien
escriba rjjuapa.link, mándalo a los ordenadores de GitHub".

## 2. Cómo funciona tu blog

- Cada post es un archivo de texto `.md` (Markdown) en `src/content/posts/`.
- Cuando subes un post nuevo a GitHub, GitHub construye la web y la publica sola en un par de minutos.
- No necesitas saber programar para escribir: Markdown es texto con unos pocos símbolos
  (`## Subtítulo`, `**negrita**`, `- lista`).

## 3. Crear tu cuenta y subir la web (se hace una vez)

No hace falta instalar nada: este ordenador ya tiene **Git**, el programa que sube la carpeta a GitHub.

1. Crea una cuenta gratis en <https://github.com/signup>. Apunta tu **nombre de usuario**; abajo lo
   llamaremos `rjjuapa`.
2. Para que tu correo no salga publicado en la web: en GitHub, **foto de perfil → Settings → Emails**,
   marca **Keep my email addresses private** y copia la dirección que aparece, del tipo
   `77856646+rjjuapa@users.noreply.github.com`.
3. Crea el repositorio vacío: <https://github.com/new>
   - **Repository name**: `rjjuapa-web`
   - Marca **Public** (GitHub Pages es gratis solo con repositorios públicos; tu web es pública igualmente).
   - **No** marques "Add a README", ni .gitignore, ni licencia: tiene que quedar vacío.
   - Pulsa **Create repository**.
4. Sube la carpeta. Dile a Claude tu usuario y la dirección noreply del paso 2 y lo hace por ti. O
   hazlo tú en PowerShell, dentro de la carpeta `C:\Users\rjuarez\EntornoClaudeCode\rjjuapa-web`:

   ```powershell
   git init -b main
   git config user.name "rjjuapa"
   git config user.email "77856646+rjjuapa@users.noreply.github.com"
   git add .
   git commit -m "Primera versión del blog"
   git remote add origin https://github.com/rjjuapa/rjjuapa-web.git
   git push -u origin main
   ```

   La primera vez se abrirá una ventana de **inicio de sesión de GitHub**: pulsa
   **Sign in with your browser** y acepta en el navegador. Queda recordado para las siguientes veces.
5. En la web de GitHub, abre tu repositorio: `https://github.com/rjjuapa/rjjuapa-web`.
6. Ve a **Settings → Pages**. En **Source** elige **GitHub Actions**.
7. Ve a la pestaña **Actions**. Verás "Publicar web" ejecutándose. Cuando salga el ✅ verde, tu web ya
   está en internet en una dirección provisional de GitHub. Si sale ❌ rojo, pulsa
   **Re-run all jobs**; si sigue fallando, copia el error y pídeme ayuda.

## 4. Conectar tu dominio rjjuapa.link (se hace una vez)

### 4.1 En GitHub
1. **Settings → Pages → Custom domain**: escribe `rjjuapa.link` y pulsa **Save**.

### 4.2 En Cloudflare (donde está tu dominio)
1. Entra en <https://dash.cloudflare.com> con tu cuenta.
2. En la lista de dominios, pulsa **rjjuapa.link**.
3. En el menú de la izquierda: **DNS → Records** (en español: **DNS → Registros**).
4. Si ya hay registros de tipo **A**, **AAAA** o **CNAME** con nombre `rjjuapa.link` (o `@`) o `www`,
   bórralos (**Edit → Delete**). No toques los de tipo **MX** o **TXT**: son del correo.
5. Pulsa **Add record** una vez por cada fila de esta tabla. En cada uno:
   - **Type**: el tipo de la tabla.
   - **Name**: escribe `@` (Cloudflare lo cambia solo a `rjjuapa.link`) o `www`.
   - **IPv4 / IPv6 address** o **Target**: el valor de la tabla.
   - **Proxy status**: pulsa la nube naranja para que se ponga **gris, "DNS only"**. ⚠️ Esto es
     importante: con la nube naranja, GitHub no puede crear el candado HTTPS de tu web.
   - **TTL**: déjalo en **Auto**. Pulsa **Save**.

| Type | Name | Valor | Proxy |
|---|---|---|---|
| A | `@` | `185.199.108.153` | DNS only (gris) |
| A | `@` | `185.199.109.153` | DNS only (gris) |
| A | `@` | `185.199.110.153` | DNS only (gris) |
| A | `@` | `185.199.111.153` | DNS only (gris) |
| AAAA | `@` | `2606:50c0:8000::153` | DNS only (gris) |
| AAAA | `@` | `2606:50c0:8001::153` | DNS only (gris) |
| AAAA | `@` | `2606:50c0:8002::153` | DNS only (gris) |
| AAAA | `@` | `2606:50c0:8003::153` | DNS only (gris) |
| CNAME | `www` | `rjjuapa.github.io` | DNS only (gris) |

(Cambia `rjjuapa` por tu nombre de usuario de GitHub, en minúsculas.)

Al terminar deberías ver 9 registros, todos con la nube gris.

### 4.3 Esperar y activar el candado (HTTPS)
- Con Cloudflare los cambios suelen notarse en **5-30 minutos** (a veces hasta unas horas).
- Vuelve a **Settings → Pages**. Cuando ponga que el dominio está bien configurado, marca
  **Enforce HTTPS** (puede tardar un rato en dejarte marcarlo).
- Abre <https://rjjuapa.link>. ¡Ya está!

Recomendado: en tu perfil de GitHub, **Settings → Pages → Add a domain**, verifica `rjjuapa.link`
(te pedirá añadir un registro TXT: créalo en Cloudflare igual que los anteriores, con **Type** TXT y el
nombre y el valor que te dé GitHub). Así nadie más puede usar tu dominio en GitHub.

## 5. Escribir un post nuevo (lo de cada día)

**Desde el navegador, sin instalar nada:**
1. En GitHub, entra en `src/content/posts/` y abre `_PLANTILLA.md`. Copia todo su texto.
2. Vuelve a `src/content/posts/`, pulsa **Add file → Create new file**.
3. Nombre del archivo: algo como `borrasca-de-diciembre.md` (sin espacios ni tildes; será la dirección
   del post: `rjjuapa.link/posts/borrasca-de-diciembre/`).
4. Pega la plantilla y rellena la cabecera:
   - `titulo`: el título.
   - `resumen`: una frase que se ve en la portada.
   - `fecha`: en formato `2026-12-24`.
   - `tema`: uno de `meteorologia`, `agapornis`, `domotica`, `ingenieria` (tal cual, sin tildes).
   - `borrador: true` lo esconde. Ponlo en `false` o borra la línea para publicarlo.
5. Escribe el texto debajo de la segunda línea `---`.
6. Pulsa **Commit changes**. En 1-2 minutos estará publicado.

**Fotos:** sube la imagen a `public/imagenes/` (**Add file → Upload files**) y en el post escribe
`![Descripción de la foto](/imagenes/nombre-de-la-foto.jpg)`. Reduce las fotos del móvil a unos
1600 px de ancho antes de subirlas para que la web cargue rápido.

## 6. Chuleta de Markdown

```
## Subtítulo
### Sub-subtítulo
**negrita**  *cursiva*
- elemento de lista
1. lista numerada
[texto del enlace](https://www.aemet.es)
![foto](/imagenes/foto.jpg)
> una cita destacada
```

## 7. Cambiar cosas de la web

| Quiero cambiar… | Archivo |
|---|---|
| El texto "Sobre mí" | `src/pages/sobre-mi.astro` |
| El saludo de la portada | `src/pages/index.astro` |
| Nombres, iconos, colores y descripciones de los temas | `src/temas.ts` |
| Colores y tipografía general | `src/styles/global.css` |
| Borrar los posts de ejemplo | Borra los `.md` de `src/content/posts/` (deja `_PLANTILLA.md`) |

## 8. Ver la web en tu ordenador antes de publicar (opcional)

Si un día quieres probar cambios de diseño antes de subirlos, con Node.js instalado:

```powershell
npm install
```

```powershell
npm run dev
```

y abre <http://localhost:4321> en el navegador. Los cambios se ven al guardar.

## 9. Si algo falla

- **La pestaña Actions muestra ❌**: casi siempre es un error en la cabecera de un post (un `tema`
  mal escrito, una fecha mal puesta o falta una comilla). Abre el error y busca el nombre del archivo.
- **rjjuapa.link no carga**: espera unas horas tras cambiar el DNS. Puedes comprobarlo en
  <https://dnschecker.org> poniendo `rjjuapa.link` y tipo `A`.
- **Sale "404 There isn't a GitHub Pages site here"**: revisa que en **Settings → Pages** esté el
  dominio guardado y que el último Actions esté en verde.
