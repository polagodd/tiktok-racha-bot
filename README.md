<div align="center">

# 🔥 TikTok Racha Bot

**Nunca más pierdas una racha de TikTok.**
Un bot que manda un mensaje todos los días a los chats que elijas, gratis y en la nube con GitHub Actions.

![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-automático-2088FF?logo=githubactions&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-Chromium-2EAD33?logo=playwright&logoColor=white)
![Precio](https://img.shields.io/badge/precio-gratis-brightgreen)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)

[Cómo funciona](#-cómo-funciona) •
[Instalación paso a paso](#-instalación-paso-a-paso) •
[Configuración](#%EF%B8%8F-configuración) •
[Horario exacto](#-horario-exacto-con-cron-joborg-recomendado) •
[El código explicado](#-el-código-explicado) •
[Problemas](#-solución-de-problemas) •
[FAQ](#-preguntas-frecuentes)

</div>

---

> [!WARNING]
> **Léelo antes de usarlo**
> - Automatizar tu cuenta va contra las condiciones de uso de TikTok. Podrían cerrarte la sesión, pedirte verificación o restringir la cuenta. **Úsalo bajo tu propia responsabilidad.**
> - Tu cookie `sessionid` da **acceso completo a tu cuenta**. No la compartas con nadie, no la pegues en el código ni en chats, y guárdala solo como *secret* de GitHub.
> - Usa siempre un **repositorio privado**. Por seguridad, el bot no se ejecuta en repositorios públicos.
> - **Nunca mandes muchos mensajes seguidos.** Si TikTok ve decenas de mensajes automáticos en poco tiempo, **cierra tu sesión en todos los dispositivos**. Por eso el bot envía como máximo **una vez al día**, aunque lo lancen muchas veces.

---

## ✨ Características

| | |
|---|---|
| 🆓 **100% gratis** | Funciona con los minutos gratis de GitHub Actions. Gasta ~30 de los 2000 minutos al mes. |
| ☁️ **Sin PC encendido** | Se ejecuta en servidores de GitHub. Tu ordenador puede estar apagado. |
| 🎯 **Tú eliges los chats** | Solo manda mensajes a los chats que pongas en la lista. |
| ⏰ **4 intentos al día** | Si GitHub se salta una ejecución, la siguiente la cubre. |
| 🛡 **Máximo 1 envío por día** | Aunque lo lancen 100 veces, solo manda un mensaje al día. Protege tu cuenta. |
| ⏱ **Horario exacto (opcional)** | Con [cron-job.org](#-horario-exacto-con-cron-joborg-recomendado), a la hora que elijas, sin depender de GitHub. |
| ✅ **Confirma el envío** | Comprueba que el mensaje aparece en el chat antes de darlo por enviado. |
| 📸 **Capturas si falla** | Si algo sale mal, guarda pantallazos para ver qué pasó. |
| 📧 **Te avisa** | GitHub te manda un email si alguna ejecución falla. |
| 🌍 **Funciona desde EE. UU.** | Detecta solo el centro de datos de TikTok de tu cuenta. |

---

## 🧠 Cómo funciona

```mermaid
flowchart LR
    A["⏰ GitHub Actions<br/>(todos los días)"] --> B["🌐 Abre Chromium<br/>con Playwright"]
    B --> C["🍪 Pone tu cookie<br/>sessionid"]
    C --> D{"¿TikTok acepta<br/>la sesión?"}
    D -- "No" --> E["🔁 Prueba otro<br/>centro de datos"]
    E --> D
    D -- "Sí" --> F["💬 Abre tus mensajes"]
    F --> G["🔎 Busca cada chat<br/>de tu lista"]
    G --> H["✍️ Escribe 🔥<br/>y pulsa Enter"]
    H --> I["✅ Comprueba que<br/>se envió"]
```

El bot no usa ninguna API secreta de TikTok. Abre la web de TikTok en un navegador real (Chromium), igual que harías tú, y escribe el mensaje en cada chat.

---

## 🚀 Instalación paso a paso

> Tiempo estimado: **10 minutos**. No hace falta instalar nada en tu ordenador.

### Paso 1 · Crea tu copia privada

1. Arriba en esta página, pulsa el botón verde **`Use this template`** → **`Create a new repository`**.
2. Ponle el nombre que quieras, por ejemplo `mi-racha`.
3. Marca **🔒 Private**. **Es muy importante.**
4. Pulsa **`Create repository`**.

> [!IMPORTANT]
> No uses "Fork". Los forks de un repositorio público son públicos, y cualquiera podría ver tus chats en los registros. El bot no se ejecuta en repositorios públicos.

### Paso 2 · Consigue tu `sessionid`

Es la cookie que dice a TikTok que eres tú.

1. En el **ordenador**, abre [tiktok.com](https://www.tiktok.com) con tu sesión iniciada.
2. Pulsa **`F12`** (o clic derecho → *Inspeccionar*).
3. Ve a la pestaña **Application** (*Aplicación*). En Firefox se llama **Almacenamiento**. Si no la ves, búscala en el botón **`»`**.
4. A la izquierda: **Storage → Cookies → `https://www.tiktok.com`**.
5. En el filtro, escribe `sessionid`.
6. Haz clic en la fila que se llama **exactamente `sessionid`**. No elijas `sessionid_ss` ni `sid_guard`.
7. Copia el **Value**. Es un texto de unos **32 caracteres**, solo letras y números.

<details>
<summary>❓ ¿No es mejor un código para pegar en la consola?</summary>

<br/>

No se puede: la cookie `sessionid` es **HttpOnly** y el JavaScript de la página no puede leerla. Desconfía de cualquiera que te pase un "código para la consola" que te da el token. Es el truco típico para robar cuentas.

</details>

<details>
<summary>❓ Me sale <code>msToken</code>, ¿sirve?</summary>

<br/>

No. `msToken` es un token temporal que no inicia sesión. Necesitas **`sessionid`**.

</details>

### Paso 3 · Guarda el token como secret

1. En **tu** repositorio, ve a **Settings → Secrets and variables → Actions**.
2. En la sección **Repository secrets**, pulsa **`New repository secret`**.
3. Rellena así:
   - **Name:** `TIKTOK_SESSIONID`
   - **Secret:** el valor que copiaste
4. Pulsa **`Add secret`**.

> [!TIP]
> Tiene que ir en **Repository secrets**, no en *Environments*. Si lo creas dentro de un environment, el bot no lo encuentra.

### Paso 4 · Mira cómo se llaman tus chats

1. Ve a la pestaña **Actions** de tu repositorio. Si te pide activar los workflows, acepta.
2. A la izquierda, elige **📋 Listar mis chats**.
3. Pulsa **`Run workflow`** → **`Run workflow`**.
4. Espera unos 2 minutos, entra en la ejecución y abre el paso **Listar chats**. Verás algo así:

```text
Tus chats (copia los nombres exactos a chats.json):

  1. ana_123
  2. Juan 🐻
  3. 𝓶𝓪𝓻𝓲𝓪
  ...
```

Esta prueba **no envía ningún mensaje**.

### Paso 5 · Elige los chats y el mensaje

En tu repositorio, abre `chats.json`, pulsa el lápiz ✏️ y pon los nombres que quieras:

```json
{
  "chats": ["ana_123", "Juan 🐻", "maria"],
  "message": "🔥"
}
```

Pulsa **`Commit changes`**.

- Los nombres con letras especiales (`𝓶𝓪𝓻𝓲𝓪`) puedes escribirlos normales (`maria`).
- Para **agregar** un chat, añádelo a la lista. Para **quitarlo**, bórralo.

### Paso 6 · Pruébalo

1. **Actions** → **🔥 Racha TikTok** → **`Run workflow`** → **`Run workflow`**.
2. Espera unos 2 minutos.
3. Si sale ✅, en el paso **Enviar mensajes** verás:

```text
Sesión aceptada (centro de datos useast1a).
✅ Enviado a "ana_123"
✅ Enviado a "Juan 🐻"
Listo: 2/2 enviados.
```

> [!NOTE]
> Esta prueba **sí envía el mensaje de verdad**, y cuenta como el envío de hoy: los intentos automáticos de hoy ya no mandarán nada más.

### Paso 7 · ¡Listo! 🎉

A partir de ahora se ejecuta **solo, todos los días**. No tienes que hacer nada más.

> [!TIP]
> Si no vives en Argentina, ajusta la zona horaria y los horarios: mira [Cambiar los horarios](#cambiar-los-horarios).

---

## ⚙️ Configuración

### Cambiar los horarios

El bot intenta enviar **4 veces al día**. El primer intento que funciona manda el mensaje, y los siguientes ven que hoy ya se envió y terminan sin hacer nada. Así, aunque GitHub se salte alguna ejecución, tus amigos reciben **un solo mensaje al día**.

¿Por qué 4 intentos? GitHub avisa de que las tareas programadas pueden retrasarse o **saltarse** cuando sus servidores están saturados, sobre todo a la hora en punto. Con un solo horario, un día cualquiera podrías perder la racha.

Para cambiarlo, edita `.github/workflows/racha.yml`:

**1. Tu zona horaria**, que define qué es "hoy":

```yaml
env:
  ZONA_HORARIA: America/Argentina/Buenos_Aires
```

Por ejemplo: `America/Bogota`, `America/Mexico_City`, `America/Santiago`, `America/Lima`, `Europe/Madrid`. Aquí tienes [la lista completa](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).

**2. Los horarios**, en las líneas `cron`. **La hora está en UTC.**

```yaml
- cron: '17 15 * * *'   # minuto hora * * *
```

Para pasar tu hora local a UTC, **resta** tu diferencia horaria. Por ejemplo, Argentina es UTC−3, así que las 12:17 de Argentina son las 15:17 UTC.

| Tu país | Zona | 1er intento ≈ 12:17 | Último ≈ 22:11 |
|---|---|---|---|
| 🇦🇷 Argentina · 🇺🇾 Uruguay | UTC−3 | `17 15 * * *` | `11 1 * * *` |
| 🇨🇱 Chile *(horario de verano)* | UTC−3 | `17 15 * * *` | `11 1 * * *` |
| 🇨🇴 Colombia · 🇵🇪 Perú · 🇪🇨 Ecuador | UTC−5 | `17 17 * * *` | `11 3 * * *` |
| 🇲🇽 México (centro) | UTC−6 | `17 18 * * *` | `11 4 * * *` |
| 🇪🇸 España *(invierno)* | UTC+1 | `17 11 * * *` | `11 21 * * *` |

> [!TIP]
> - Usa minutos "raros" (17, 43, 29…), no `0`: a la hora en punto GitHub está más saturado.
> - Deja el último intento **al menos 1–2 horas antes de la medianoche**, porque GitHub puede retrasarlo.
> - **Nunca se envía más de una vez al día**, ni siquiera con el botón **Run workflow**. Solo si marcas la casilla **forzar** al lanzarlo a mano. Úsala con cuidado: muchos mensajes seguidos hacen que TikTok cierre tu sesión en todos los dispositivos.

### Variables disponibles

| Dónde | Nombre | Obligatorio | Para qué sirve |
|---|---|:---:|---|
| Secret | `TIKTOK_SESSIONID` | ✅ | Tu cookie de sesión. |
| `chats.json` | `chats` | ✅ | Lista de chats a los que se envía. |
| `chats.json` | `message` | | Texto a enviar. Por defecto `🔥`. |
| Secret | `CHATS` | | Alternativa a `chats.json`: nombres separados por comas. Si existe, **tiene prioridad**. |
| Secret | `MESSAGE` | | Alternativa a `message`. Si existe, **tiene prioridad**. |
| Workflow (`env`) | `ZONA_HORARIA` | | Tu zona horaria, para saber qué es "hoy". Por defecto Argentina. |
| Variable de entorno | `TIKTOK_IDC` | | Centros de datos a probar, por ejemplo `useast1a,alisg`. Normalmente no hace falta tocarlo. |
| Variable de entorno | `HEADLESS` | | `false` para ver el navegador (solo en tu PC). |

> [!TIP]
> Si prefieres que ni siquiera se vean los nombres de tus chats en el código, deja `chats.json` con cualquier valor y usa el secret `CHATS`, por ejemplo `ana_123,Juan 🐻,maria`.

---

## ⏱ Horario exacto con cron-job.org (recomendado)

Los horarios de GitHub **no son fiables**. En repositorios nuevos a veces tardan días en empezar a funcionar, y en horas de carga se retrasan o se saltan. Para que el bot se ejecute **a la hora exacta**, puedes usar [cron-job.org](https://cron-job.org), un servicio gratuito que cada día le dice a GitHub "lanza el bot", igual que pulsar **Run workflow**.

```mermaid
flowchart LR
    A["⏰ cron-job.org<br/>(12:05 cada día)"] -- "POST + token" --> B["🐙 GitHub API<br/>workflow_dispatch"]
    B --> C["🔥 Racha TikTok"]
    C --> D{"¿Ya se envió<br/>hoy?"}
    D -- "Sí" --> E["⏭ No hace nada"]
    D -- "No" --> F["✅ Envía"]
```

Los 4 horarios de GitHub se quedan como respaldo, y como el bot nunca envía más de una vez al día, no hay mensajes repetidos.

### A · Crea un token de GitHub (solo para lanzar el bot)

1. Entra en **[github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new)**.
2. Rellena:
   - **Token name:** `cron-racha`
   - **Expiration:** la que prefieras. Más corta es más segura, pero tendrás que renovarlo.
   - **Repository access:** **Only select repositories** → elige **tu** repositorio privado.
3. En **Permissions**, pulsa **+ Add permissions**, busca **Actions** y márcalo.
4. Al lado de **Actions**, cambia **Access: Read-only** por **Read and write**. *Metadata: Read-only* se añade solo y es obligatorio.
5. Pulsa **Generate token** y copia el token (`github_pat_...`). GitHub **solo lo muestra una vez**.

> [!CAUTION]
> El token es una contraseña. **Pégalo solo en cron-job.org.** No lo pongas en el código, en un *issue* ni en ningún chat. Si se te escapa, ve a [tus tokens](https://github.com/settings/personal-access-tokens) → `cron-racha` → **Regenerate token**.

<details>
<summary>❓ No me aparece "Read and write"</summary>

<br/>

- Comprueba que en **Repository access** elegiste **Only select repositories**. Con *Public repositories* solo se permite lectura.
- El permiso no aparece en una lista: hay que añadirlo con **+ Add permissions** y luego cambiar el desplegable **Access** de esa fila.

</details>

### B · Crea la tarea en cron-job.org

Crea una cuenta gratis en [cron-job.org](https://cron-job.org) y pulsa **Create cronjob**.

**Pestaña COMMON**

| Campo | Valor |
|---|---|
| **Title** | `Racha TikTok` |
| **URL** | `https://api.github.com/repos/TU_USUARIO/TU_REPO/actions/workflows/racha.yml/dispatches` |
| **Execution schedule** | ⚠️ Marca **Every day at** y elige la hora, por ejemplo **12 : 05** |

> [!WARNING]
> **cron-job.org trae marcado por defecto "Every 15 minutes".** Si no lo cambias, lanzará el bot 96 veces al día. Antes de guardar, comprueba en **Next executions** (a la derecha) que sale **una sola ejecución por día**.

**Pestaña ADVANCED**

| Campo | Valor |
|---|---|
| **Headers** | `Authorization` → `Bearer github_pat_...` (con un **espacio** después de `Bearer`) |
| | `Accept` → `application/vnd.github+json` |
| | `X-GitHub-Api-Version` → `2022-11-28` |
| | `Content-Type` → `application/json` (botón *Add content-type header now*) |
| **Time zone** | La tuya, por ejemplo `America/Argentina/Buenos_Aires` |
| **Request method** | **`POST`** |
| **Request body** | `{"ref":"main"}` |

### C · Pruébalo

1. Pulsa **TEST RUN**. Tiene que responder **`204 No Content`**.
2. En la pestaña **Actions** de tu repositorio aparecerá una ejecución nueva (como *Manually run*).
3. Pulsa **SAVE** / **CREATE**.

| Respuesta | Qué significa |
|---|---|
| `204` | ✅ Todo bien. |
| `401` | El token está mal copiado o falta `Bearer ` con espacio. |
| `403` | El token no tiene **Actions: Read and write**. |
| `404` | La URL está mal (usuario, repositorio o nombre del workflow) o el token no tiene acceso a ese repositorio. |
| `422` | Falta el body `{"ref":"main"}` o la rama no se llama `main`. |
| *"malformed job"* | Revisa la pestaña COMMON: título, URL sin espacios y horario. Prueba guardar primero y luego *Test run*. |

---

## 📂 El código explicado

```text
📦 tiktok-racha-bot
 ┣ 📂 .github/workflows
 ┃ ┣ 📜 racha.yml          → tarea diaria que envía los mensajes
 ┃ ┗ 📜 listar-chats.yml   → tarea manual que muestra tus chats
 ┣ 📜 lib.js               → abre TikTok con tu sesión y lee la lista de chats
 ┣ 📜 streak.js            → envía el mensaje a cada chat elegido
 ┣ 📜 list-chats.js        → imprime los nombres de tus chats
 ┣ 📜 chats.json           → tu lista de chats y el mensaje
 ┗ 📜 package.json         → dependencias (solo Playwright)
```

<details>
<summary><b>📜 <code>lib.js</code>: abrir TikTok con tu sesión</b></summary>

<br/>

Es el corazón del bot. Exporta dos funciones:

**`openTikTok({ headless })`**
1. Lee `TIKTOK_SESSIONID` del entorno. Si falta, se detiene con un aviso.
2. Abre Chromium con Playwright, con idioma español y un `userAgent` de Chrome en Windows.
3. Mete tu sesión en las cookies `sessionid`, `sessionid_ss` y `sid_tt`. TikTok usa las tres con el mismo valor.
4. **Añade la cookie `tt-target-idc`**, que le dice a TikTok en qué centro de datos está tu cuenta. Sin ella, cuando el bot entra desde los servidores de GitHub en EE. UU., TikTok responde *"session expired"*. El bot prueba en orden `useast1a`, `alisg`, `maliva` y `useast2a` hasta que uno funciona.
5. Va a `tiktok.com/messages`. Si TikTok lo manda a `/login` con todos los centros de datos, la sesión no vale y lanza un error claro.
6. Espera a que aparezca la lista de chats (`[data-e2e="dm-new-conversation-item"]`).

**`getChatItems(page)`**
Recorre la lista de conversaciones y saca el nombre de cada una desde `[data-e2e="dm-new-conversation-nickname"]`.

</details>

<details>
<summary><b>📜 <code>streak.js</code>: enviar los mensajes</b></summary>

<br/>

1. **`loadConfig()`** lee `chats.json`. Si existen los secrets `CHATS` o `MESSAGE`, los usa en su lugar.
2. Abre TikTok con `openTikTok()`.
3. Para cada chat de la lista, **`sendToChat()`**:
   - Busca el chat por nombre. Primero exacto y, si no, que lo contenga. Normaliza con `NFKC`, así `𝓶𝓪𝓻𝓲𝓪` y `maria` coinciden.
   - Hace clic en el chat y espera la caja de texto (el editor `contenteditable`).
   - Escribe el mensaje con `insertText`, que funciona con emojis, y pulsa **Enter**.
   - **Comprueba** que el último mensaje del chat (`[data-e2e="dm-new-message-text"]`) es el que acaba de enviar.
4. Si un chat falla, guarda `error-<chat>.png` y sigue con los demás.
5. Al final imprime el resumen. Si algún chat falló, la ejecución sale con error y GitHub te avisa por email.

</details>

<details>
<summary><b>📜 <code>list-chats.js</code>: ver tus chats</b></summary>

<br/>

Abre TikTok con tu sesión y muestra la lista numerada de tus chats, con el nombre exacto que tienes que poner en `chats.json`. **No envía nada.**

</details>

<details>
<summary><b>📜 <code>.github/workflows/racha.yml</code>: la tarea diaria</b></summary>

<br/>

- **`schedule` / `cron`:** los 4 intentos diarios (en UTC).
- **`workflow_dispatch`:** añade el botón *Run workflow* para lanzarlo a mano, con una casilla opcional **forzar** para enviar aunque ya se haya enviado hoy.
- **`concurrency`:** nunca hay dos ejecuciones a la vez; si llega otra, espera a que termine la primera y luego ve que ya se envió.
- **`if: github.event.repository.private == true`:** solo se ejecuta en repositorios privados, para proteger tus datos.
- **Paso "¿Ya se envió hoy?":** en todas las ejecuciones, salvo que marques **forzar**. Usa `gh run list` (con el token automático de GitHub y el permiso `actions: read`) para mirar si alguna ejecución terminó bien **hoy** en tu `ZONA_HORARIA`. Si la hay, se saltan todos los demás pasos.
- **Resto de pasos:** instala Node 20 y las dependencias, descarga Chromium, ejecuta `streak.js` con tus secrets y, si falla, sube las capturas como *artifact* durante 3 días.

</details>

<details>
<summary><b>💻 Ejecutarlo en tu ordenador (opcional)</b></summary>

<br/>

Necesitas [Node.js](https://nodejs.org) 18 o superior. En PowerShell:

```powershell
npm install
npx playwright install chromium
$env:TIKTOK_SESSIONID = "TU_SESSIONID"
$env:HEADLESS = "false"   # para ver el navegador
npm run listar            # muestra tus chats, no envía nada
npm run enviar            # envía el mensaje a los chats de chats.json
```

En macOS o Linux, cambia `$env:VAR = "..."` por `export VAR="..."`.

</details>

---

## 🛠 Solución de problemas

| Error | Causa | Solución |
|---|---|---|
| `TikTok redirigió al login` | El `sessionid` es incorrecto o caducó. | Vuelve a copiarlo (Paso 2) y actualiza el secret. Comprueba que es `sessionid` y no `msToken`. |
| `Falta la variable de entorno TIKTOK_SESSIONID` | El secret no existe o está en un *environment*. | Créalo en **Repository secrets** con ese nombre exacto. |
| `No encontré el chat "..."` | El nombre no coincide, o el chat es muy antiguo y no aparece en la lista. | Usa **📋 Listar mis chats** y copia el nombre exacto. |
| `No se cargó la lista de chats` | TikTok cambió su web. | Mira las capturas en *Artifacts* y abre un *issue*. |
| `No pude confirmar el envío` | El mensaje no apareció en el chat. | Mira la captura. Puede que el chat no admita mensajes. |
| El workflow aparece como **skipped** | El repositorio es público. | Crea tu copia como **privada** (Paso 1). |
| No se ejecutó a la hora | GitHub retrasó o saltó la ejecución. | Normal de vez en cuando: el siguiente intento del día lo cubre. Si ves que se acerca la medianoche sin envío, pulsa **Run workflow**. |
| Un intento termina en segundos sin enviar | Hoy ya se envió en un intento anterior. | Es lo esperado. En el registro verás `Hoy (...) ya enviado: 1`. |
| Decenas de ejecuciones seguidas en *Actions* | El servicio externo (cron-job.org) quedó en **"Every 15 minutes"**. | Desactiva la tarea, cambia a **Every day at** y comprueba *Next executions*. El bot igualmente envía solo 1 vez al día. |
| TikTok cerró la sesión en **todos** los dispositivos | TikTok detectó actividad automática: muchos mensajes seguidos o accesos raros. | Vuelve a entrar en el móvil, cambia la contraseña y **deja el bot parado unos días**. Después pon un `sessionid` nuevo en el secret. |
| GitHub nunca lanza los horarios | Los horarios de GitHub no son fiables, sobre todo en repositorios nuevos. | Usa [cron-job.org](#-horario-exacto-con-cron-joborg-recomendado). |

> [!TIP]
> Cuando una ejecución falla, entra en ella y descarga **capturas-error** (abajo, en *Artifacts*). Son pantallazos de lo que vio el bot.

---

## ❓ Preguntas frecuentes

<details>
<summary><b>¿Va a funcionar los 365 días del año sin tocar nada?</b></summary>

<br/>

Casi. Tendrás que actualizar el `sessionid` cuando caduque, normalmente cada pocos meses. También caduca si cierras sesión, cambias la contraseña o cierras todas las sesiones. Cuando pase, GitHub te avisará por email.

</details>

<details>
<summary><b>¿Es seguro?</b></summary>

<br/>

El token se guarda como *secret* cifrado de GitHub. No aparece en el código ni en los registros, donde GitHub lo tapa con `***`. El código es abierto: puedes leerlo entero, son unas 200 líneas. Aun así, cualquiera con acceso a tu repositorio podría usar el secret, así que no agregues colaboradores en los que no confíes.

</details>

<details>
<summary><b>¿Cuánto cuesta?</b></summary>

<br/>

Nada. GitHub da 2000 minutos gratis al mes en repositorios privados, y cada ejecución gasta 1–2 minutos.

</details>

<details>
<summary><b>¿Puedo mandar un mensaje distinto a cada chat?</b></summary>

<br/>

Ahora mismo todos reciben el mismo mensaje. Puedes adaptar `loadConfig()` en `streak.js` para leer un mensaje por chat.

</details>

<details>
<summary><b>¿Funciona con grupos?</b></summary>

<br/>

Sí, si el grupo aparece en tu lista de mensajes. Usa el nombre que muestra **📋 Listar mis chats**.

</details>

<details>
<summary><b>¿Me pueden banear?</b></summary>

<br/>

Puede pasar. Va contra las normas de TikTok. Con un mensaje al día el riesgo es bajo, pero no es cero.

Lo que seguro que **sí** provoca problemas es mandar muchos mensajes seguidos. En las pruebas, unos 8 mensajes en 2 horas bastaron para que TikTok **cerrara la sesión en todos los dispositivos**. Por eso el bot ahora envía como máximo una vez al día.

</details>

<details>
<summary><b>¿Y si quiero enviar dos veces el mismo día?</b></summary>

<br/>

Ve a **Actions → 🔥 Racha TikTok → Run workflow** y marca la casilla **forzar**. Úsala solo de forma puntual.

</details>

---

## 🤝 Contribuir

¿TikTok cambió algo y el bot dejó de funcionar? ¿Tienes una mejora?

1. Abre un **issue** explicando el problema (sin pegar tu token ni capturas con datos privados).
2. O haz un **pull request** con el arreglo.

---

<div align="center">

Hecho con 🔥 para que nadie pierda una racha.

⭐ **Si te sirvió, dale una estrella al repositorio** ⭐

<sub>Proyecto no oficial, sin relación con TikTok ni ByteDance. Licencia MIT.</sub>

</div>
