<#
.SYNOPSIS
    Renueva el contador de horas del Modo Desarrollador de LG webOS.
.DESCRIPTION
    Usa el Session Token de tu cuenta de desarrollador LG (puedes obtenerlo desde
    webOS Dev Manager o el archivo /var/luna/preferences/devmode_enabled en la TV).
.EXAMPLE
    .\renew-devmode.ps1 -SessionToken "TU_SESSION_TOKEN_AQUI"
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$SessionToken
)

$url = "https://developer.lge.com/secure/ResetDevModeSession.dev?sessionToken=$SessionToken"

try {
    $response = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 20
    Write-Host "Respuesta de LG Developer:" -ForegroundColor Cyan
    $response | ConvertTo-Json -Depth 4
} catch {
    Write-Error "No se pudo renovar la sesión: $($_.Exception.Message)"
    exit 1
}
