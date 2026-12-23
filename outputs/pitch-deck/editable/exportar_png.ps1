# Exporta cada diapositiva a PNG con PowerPoint (revisión visual). Uso: powershell -File exportar_png.ps1 deck.pptx carpeta
param([string]$Deck, [string]$Salida)
$ErrorActionPreference = 'Stop'
$pp = New-Object -ComObject PowerPoint.Application
try {
  $pres = $pp.Presentations.Open((Resolve-Path $Deck).Path, $true, $false, $false)
  New-Item -ItemType Directory -Force -Path $Salida | Out-Null
  $i = 1
  foreach ($s in $pres.Slides) {
    $s.Export((Join-Path (Resolve-Path $Salida).Path ("diapo-{0:D2}.png" -f $i)), 'PNG', 1600, 900)
    $i++
  }
  $pres.Close()
  "exportadas: $($i - 1)"
} finally {
  $pp.Quit()
}
