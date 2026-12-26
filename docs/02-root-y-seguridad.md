# 02. Root ("Puenteo"), Seguridad, Bloqueo OTA y Debloat

> ⚠️ **ADVERTENCIA IMPORTANTE:** Los televisores LG **no tienen modo de recuperación (recovery)**. Si bien los scripts oficiales de `webosbrew` están probados, manipular particiones del sistema o archivos críticos sin cuidado puede dejar la TV inutilizable (*brick*). Procede bajo tu propia responsabilidad.

## 1. Antes de hacer nada: desactiva actualizaciones automáticas
En tu televisor LG:
1. Ve a **Configuración** → **Soporte** → **Actualización de software**.
2. **Desactiva** `Permitir actualizaciones automáticas`.
3. Si aparece un aviso de actualización disponible, selecciona siempre **No / Más tarde**.

## 2. Verifica tu firmware en `cani.rootmy.tv`
Entra a **[cani.rootmy.tv](https://cani.rootmy.tv)** (proyecto [`webosbrew/caniroot`](https://github.com/webosbrew/caniroot)) e ingresa:
- El **modelo exacto** de tu TV LG.
- Tu **versión de software** (ej. `04.60.92`).

La página te indicará al instante qué exploit sigue funcionando en esa versión y cuáles ya fueron parcheados por LG.

## 3. Exploits principales en GitHub

### A. DejaVuln (vía pendrive USB)
- **Repo:** [throwaway96/dejavuln-autoroot](https://github.com/throwaway96/dejavuln-autoroot)
- **Compatibilidad:** webOS 3.5 en adelante (siempre que tu firmware no tenga el parche).
- **Cómo funciona:** Extraes los archivos del release en un pendrive USB (FAT32), conectas el USB a la TV, abres el archivo `.mp3` especial desde el reproductor de música integrado y el exploit instala **Homebrew Channel** con permisos root automáticamente.

### B. faultmanager-autoroot (vía SSH + Modo Desarrollador)
- **Repo:** [throwaway96/faultmanager-autoroot](https://github.com/throwaway96/faultmanager-autoroot)
- **Compatibilidad:** webOS 4.0 hasta 10.0 (los firmwares más recientes de webOS 5+ ya recibieron parches).
- **Cómo funciona:** Se ejecuta un script por SSH aprovechando una sesión activa de Modo Desarrollador y deja instalado Homebrew Channel con root persistente.

### C. RootMy.TV (navegador)
- **Repo:** [RootMyTV/RootMyTV.github.io](https://github.com/RootMyTV/RootMyTV.github.io)
- **Estado:** Histórico y muy famoso, pero parcheado en casi todas las TVs actualizadas desde 2022.

## 4. Qué hacer inmediatamente después de obtener Root
1. Abre **Homebrew Channel** → **Settings**.
2. Activa **Block System Updates (Bloquear actualizaciones OTA)**.
3. Activa **Root / SSHD** si quieres acceso remoto permanente.
4. *(Opcional)* Revisa guías de debloat como **[joshii-h/lg-webos-tv-setup](https://github.com/joshii-h/lg-webos-tv-setup)** para desactivar telemetría, recomendaciones invasivas y publicidad del menú de inicio.
