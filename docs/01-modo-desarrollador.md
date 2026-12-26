# 01. Modo Desarrollador, Dev Manager y Homebrew Channel (Sin Root)

Este es el método **más seguro y recomendado** para el 90% de usuarios. No modifica el sistema ni conlleva riesgo de brick.

## Paso 1: Crear cuenta de desarrollador LG
1. Ve a [webostv.developer.lge.com](https://webostv.developer.lge.com) desde tu celular o PC.
2. Crea una cuenta gratuita (puede ser la misma o distinta a tu cuenta LG normal).

## Paso 2: Instalar y activar "Developer Mode" en la TV
1. Abre la **LG Content Store** (o Apps) en tu televisor LG.
2. Busca e instala la app oficial **Developer Mode**.
3. Ábrela e inicia sesión con tu cuenta de desarrollador LG.
4. Activa **Dev Mode Status** (la TV se reiniciará).
5. Vuelve a abrir **Developer Mode** y activa **Key Server** (Servidor de claves).
6. Anota la **IP de la TV** y la **Passphrase** que aparecen en pantalla.

## Paso 3: Conectar con webOS Dev Manager (PC)
1. Descarga **[webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop/releases)** para Windows, Mac o Linux.
2. Abre el programa → **Add Device (Agregar dispositivo)**.
3. Ingresa la IP de tu TV y la Passphrase (asegúrate de que PC y TV estén en el mismo Wi-Fi).
4. Una vez conectado, ve a la pestaña **Apps** → **Available** e instala **Homebrew Channel** con un clic.

## Paso 4: Renovar automáticamente el contador de horas
El Modo Desarrollador tiene un contador (normalmente 1000 horas; ~41 días). Si llega a 0, la TV borra las apps instaladas en Modo Desarrollador.

Tienes dos formas de evitarlo:
1. **Desde webOS Dev Manager:** En la barra lateral del dispositivo, usa el botón de renovar sesión (o sigue la guía integrada de automatización con GitHub Actions / tarea programada).
2. **Con el script incluido en este repo:** Usa `scripts/renew-devmode.ps1` con tu `sessionToken` (puedes ejecutarlo manualmente o programarlo en el Programador de Tareas de Windows cada 15 días).

## Paso 5: Agregar el repositorio de este proyecto en Homebrew Channel
1. Abre **Homebrew Channel** en tu TV.
2. Ve a **Settings** → **Add Repository**.
3. Ingresa:
   ```text
   https://mathiusvelasque.github.io/lg-webos-homebrew-hub/repo.json
   ```
4. ¡Listo! Ya puedes instalar **Pluto TV Hub** y **TikTok TV Hub** directo desde el control remoto.
