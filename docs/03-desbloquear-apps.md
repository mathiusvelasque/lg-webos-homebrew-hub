# 03. Cómo desbloquear apps no disponibles en tu país (Sin Root)

LG restringe ciertas aplicaciones en la **LG Content Store** según el país configurado en la TV. Por ejemplo, **Pluto TV**, **TikTok TV**, **Tubi** o **BBC iPlayer** pueden no aparecer si tu TV está configurada en Perú u otros países de Latinoamérica.

## Método 1: Cambiar el "País de servicios LG" (el más efectivo)
No requiere PC ni root, y puedes volver a tu país original cuando quieras:
1. Presiona el botón de **Configuración (⚙️)** en tu control remoto.
2. Ve a **General** → **Sistema** → **Ubicación** (en webOS antiguos: *General → Ubicación*).
3. Selecciona **País de servicios LG**.
4. Desmarca **Establecer automáticamente**.
5. Elige **Estados Unidos** (para Pluto TV US, Tubi, Twitch, TikTok), **España** o **México** (para Pluto TV en español).
6. Acepta los términos y la TV se reiniciará.
7. Abre **Apps / LG Content Store** y busca las apps oficiales que antes no aparecían.

> ⚠️ Nota: Al cambiar de país, es posible que algunas apps locales de tu país anterior dejen de actualizarse hasta que vuelvas a cambiar la región, pero las que ya instalaste suelen seguir funcionando.

## Método 2: Descargar `.ipk` oficiales de otras regiones con PC
Si no quieres cambiar la región de tu televisor, puedes descargar el paquete `.ipk` oficial desde los servidores de LG para otro país usando herramientas comunitarias:
- **[lennylxx/lg-ipk-download](https://github.com/lennylxx/lg-ipk-download)**: Permite consultar la tienda de LG de cualquier región y descargar el `.ipk` correspondiente para instalarlo luego con **webOS Dev Manager**.

## Método 3: Usar nuestras apps `.ipk` + Homebrew Channel
Si no quieres complicarte con regiones ni cuentas:
- Instala **Pluto TV Hub** (`com.mathius.plutotv`) desde este repositorio: te permite elegir **LatAm/Perú**, **España** o **USA** directamente, o ver canales en vivo por IPTV M3U.
- Instala **TikTok TV Hub** (`com.mathius.tiktoktv`) o el cliente comunitario **[DjVreditel/tiktok-webos](https://github.com/DjVreditel/tiktok-webos)** (`https://tinyurl.com/lg-tiktok` en Homebrew Channel).
