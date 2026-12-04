# 📝 Cambios

## 2026-12-03 · Máximo un envío por día

**Qué pasó:** un servicio externo (cron-job.org) quedó configurado por error con su horario por defecto, **cada 15 minutos**. Como las ejecuciones lanzadas desde fuera siempre enviaban, el bot mandó un mensaje cada 15 minutos. Después de unos 8 envíos en 2 horas, **TikTok cerró la sesión en todos los dispositivos**.

**Qué cambió:**
- 🛡 El paso **"¿Ya se envió hoy?"** se ejecuta ahora en **todas** las ejecuciones: horarios de GitHub, servicios externos y el botón *Run workflow*. Si hoy ya hubo un envío correcto, no hace nada.
- 🔒 `concurrency`: nunca hay dos ejecuciones a la vez. Si llega otra, espera a que termine la primera y entonces ve que ya se envió.
- ☑️ Nueva casilla **forzar** al lanzarlo a mano, para enviar aunque ya se haya enviado hoy.
- 📖 README: nueva guía de **cron-job.org** con el aviso de "Every 15 minutes", tabla de códigos de respuesta y nuevos problemas frecuentes.

## 2026-12-02 · 4 intentos al día

**Qué pasó:** GitHub no lanzó la ejecución programada y se perdió el envío del día.

**Qué cambió:**
- ⏰ 4 horarios al día, en minutos no redondos (GitHub se satura a la hora en punto).
- ✅ Solo el primer intento que funciona envía; los demás ven que ya se envió.
- 🌍 Nueva opción `ZONA_HORARIA` para definir qué es "hoy".

## 2026-12-01 · Primera versión

- Envío diario con Playwright y la cookie `sessionid`.
- Cookie `tt-target-idc` para que TikTok acepte la sesión desde los servidores de GitHub en EE. UU.
- Selectores actualizados de la web de mensajes de TikTok (`dm-new-conversation-item`).
- Confirmación de que el mensaje aparece en el chat.
- Workflow **📋 Listar mis chats**.
- Solo se ejecuta en repositorios privados.
