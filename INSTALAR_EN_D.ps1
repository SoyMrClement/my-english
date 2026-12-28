# Ejecutar desde el ZIP descomprimido en una carpeta temporal.
# Instala en D:\Aprobar-Ingles; una version anterior se conserva en D:\ con fecha.
$ErrorActionPreference = 'Stop'
$target = 'D:\Aprobar-Ingles'
if (!(Test-Path -LiteralPath 'D:\' -PathType Container)) { throw 'No se encuentra la unidad D: de este ordenador.' }
if ((Resolve-Path -LiteralPath $PSScriptRoot).Path.TrimEnd('\') -eq $target) {
    Write-Host "Ya se encuentra instalado en $target. No hay que copiar nada."
    exit 0
}
foreach ($name in @('index.html','app.js','b1-data.js','server.mjs','assets','README.md')) {
    if (!(Test-Path -LiteralPath (Join-Path $PSScriptRoot $name))) { throw "Paquete incompleto: falta $name" }
}
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$stage = "D:\Aprobar-Ingles-instalacion-$stamp"
$backup = "D:\Aprobar-Ingles-copia-$stamp"
if (Test-Path -LiteralPath $target) {
    Write-Host "La instalacion anterior quedara en $backup."
    Write-Host 'Antes de continuar, exporta el progreso en la app y cierra su servidor.'
    if ((Read-Host 'Escribe SI para actualizar conservando la copia') -ne 'SI') { Write-Host 'Cancelado. No se ha modificado nada.'; exit 0 }
}
New-Item -ItemType Directory -Path $stage | Out-Null
try {
    Get-ChildItem -LiteralPath $PSScriptRoot -Force | Where-Object { $_.Name -ne '.git' -and $_.Name -ne 'node_modules' } | Copy-Item -Destination $stage -Recurse
    if (!(Test-Path -LiteralPath (Join-Path $stage 'b1-data.js'))) { throw 'La copia de instalacion no esta completa.' }
    if (Test-Path -LiteralPath $target) { Move-Item -LiteralPath $target -Destination $backup }
    try { Move-Item -LiteralPath $stage -Destination $target }
    catch {
        if ((Test-Path -LiteralPath $backup) -and !(Test-Path -LiteralPath $target)) { Move-Item -LiteralPath $backup -Destination $target }
        throw
    }
    Write-Host "Instalado correctamente en $target"
    if (Test-Path -LiteralPath $backup) { Write-Host "Version anterior conservada en $backup" }
    Write-Host 'Abre ABRIR_APP.cmd y usa el mismo navegador y direccion que antes.'
}
catch {
    Write-Host "Error: $_"
    Write-Host "Si quedaron archivos temporales, estan en $stage."
    throw
}
