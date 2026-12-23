# Con PowerPoint: animación de la diapositiva BELL7738 y, opcionalmente, la portada del equipo.
# Se ejecuta después de autoplay.ps1. Todo arranca solo (sin clics):
#   el 7738 blanco aparece -> gira 180° (queda al revés) -> el 7738 dorado al revés aparece y el blanco se va
#   -> entra «Dale la vuelta: 7738 se lee BELL».
# Uso: powershell -File animar_bell.ps1 -Deck deck.pptx [-Portada deck-del-equipo.pptx] [-Png carpeta]
param([string]$Deck, [string]$Portada, [string]$Png)
$ErrorActionPreference = 'Stop'
$FADE = 10; $SPIN = 15; $CON = 2; $LUEGO = 3
$pp = New-Object -ComObject PowerPoint.Application
try {
  $pres = $pp.Presentations.Open((Resolve-Path $Deck).Path, $false, $false, $false)

  $bell = $null
  foreach ($s in $pres.Slides) { foreach ($sh in $s.Shapes) { if ($sh.Name -eq 'bell-7738') { $bell = $s } } }
  if (-not $bell) { throw 'No encuentro la diapositiva BELL7738' }
  $sq = $bell.TimeLine.MainSequence
  while ($sq.Count -gt 0) { $sq.Item(1).Delete() }
  $blanco = $bell.Shapes.Item('bell-7738')
  $oro = $bell.Shapes.Item('bell-al-reves')
  $sub = $bell.Shapes.Item('bell-subtitulo')

  $e = $sq.AddEffect($blanco, $FADE, 0, $LUEGO); $e.Timing.Duration = 0.8; $e.Timing.TriggerDelayTime = 0.4
  $e = $sq.AddEffect($blanco, $SPIN, 0, $LUEGO); $e.Timing.Duration = 1.4; $e.Timing.TriggerDelayTime = 0.8
  foreach ($b in $e.Behaviors) { if ($b.Type -eq 4) { $b.RotationEffect.By = 180 } }  # 4 = msoAnimTypeRotation
  $e = $sq.AddEffect($oro, $FADE, 0, $LUEGO); $e.Timing.Duration = 0.6
  $e = $sq.AddEffect($blanco, $FADE, 0, $CON); $e.Exit = -1; $e.Timing.Duration = 0.6
  $e = $sq.AddEffect($sub, $FADE, 0, $LUEGO); $e.Timing.Duration = 0.6; $e.Timing.TriggerDelayTime = 0.3

  if ($Portada) {
    # Reemplaza la portada por la diapositiva 1 del deck del equipo, con su formato, logo y animaciones.
    $src = $pp.Presentations.Open((Resolve-Path $Portada).Path, $true, $false, $false)
    $src.Slides.Item(1).Copy()
    Start-Sleep -Milliseconds 500
    $nueva = $pres.Slides.Paste(1).Item(1)
    $nueva.Design = $src.Slides.Item(1).Design
    # Al pegar se pierde el fondo propio de la portada (sólido oscuro): se vuelve a poner.
    $orig = $src.Slides.Item(1)
    $nueva.FollowMasterBackground = 0
    $nueva.Background.Fill.Solid()
    $nueva.Background.Fill.ForeColor.RGB = $orig.Background.Fill.ForeColor.RGB
    $nueva.SlideShowTransition.EntryEffect = $src.Slides.Item(1).SlideShowTransition.EntryEffect
    $src.Close()
    $pres.Slides.Item(2).Delete()
  }

  $pres.Save()
  if ($Png) {
    New-Item -ItemType Directory -Force -Path $Png | Out-Null
    $i = 1
    foreach ($s in $pres.Slides) { $s.Export((Join-Path (Resolve-Path $Png).Path ("diapo-{0:D2}.png" -f $i)), 'PNG', 1600, 900); $i++ }
  }
  "diapositivas: $($pres.Slides.Count) · animaciones BELL: $($sq.Count)"
} finally {
  if ($pres) { try { $pres.Close() } catch {} }
  # Solo se cierra PowerPoint si no había otras presentaciones abiertas.
  if ($pp.Presentations.Count -eq 0) { $pp.Quit() }
}
