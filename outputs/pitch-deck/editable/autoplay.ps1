# Con PowerPoint: cada video arranca al entrar a su diapositiva (los mudos en bucle), se guarda el deck
# y se exporta cada diapositiva a PNG para revisarla.
# Uso: powershell -File autoplay.ps1 -Deck deck.pptx -Png carpeta
param([string]$Deck, [string]$Png)
$ErrorActionPreference = 'Stop'
$pp = New-Object -ComObject PowerPoint.Application
try {
  $ruta = (Resolve-Path $Deck).Path
  $pres = $pp.Presentations.Open($ruta, $false, $false, $false)
  $n = 0
  foreach ($s in $pres.Slides) {
    foreach ($sh in $s.Shapes) {
      if ($sh.Type -eq 16) {
        $ps = $sh.AnimationSettings.PlaySettings
        $ps.PlayOnEntry = -1
        $ps.HideWhileNotPlaying = 0
        if ($sh.Name -notlike '*entrevistas*') {
          $ps.LoopUntilStopped = -1
          $sh.MediaFormat.Muted = -1
        }
        $n++
      }
    }
  }
  # Entradas escalonadas automáticas (sin clic) en el contenido de las diapositivas del pitch (2 a 9):
  # todo lo que está bajo la frase guía y no se superpone con un video aparece con un fundido corto.
  for ($k = 2; $k -le [Math]::Min(9, $pres.Slides.Count); $k++) {
    $s = $pres.Slides.Item($k)
    $medios = @($s.Shapes | Where-Object { $_.Type -eq 16 })
    $cand = @($s.Shapes | Where-Object {
      $sh = $_
      if ($sh.Type -eq 16 -or $sh.Top -lt 130 -or $sh.Top -gt 490) { return $false }
      foreach ($m in $medios) {
        if ($sh.Left -lt ($m.Left + $m.Width) -and ($sh.Left + $sh.Width) -gt $m.Left -and $sh.Top -lt ($m.Top + $m.Height) -and ($sh.Top + $sh.Height) -gt $m.Top) { return $false }
      }
      return $true
    } | Sort-Object Left, Top)
    $i = 0
    foreach ($sh in $cand) {
      $e = $s.TimeLine.MainSequence.AddEffect($sh, 10, 0, 2)
      $e.Timing.Duration = 0.45
      $e.Timing.TriggerDelayTime = 0.2 + 0.06 * $i
      $i++
    }
  }
  $pres.Save()
  if ($Png) {
    New-Item -ItemType Directory -Force -Path $Png | Out-Null
    $i = 1
    foreach ($s in $pres.Slides) {
      $s.Export((Join-Path (Resolve-Path $Png).Path ("diapo-{0:D2}.png" -f $i)), 'PNG', 1600, 900)
      $i++
    }
  }
  $pres.Close()
  "videos con autoplay: $n"
} finally {
  # Solo se cierra PowerPoint si no había otras presentaciones abiertas.
  if ($pp.Presentations.Count -eq 0) { $pp.Quit() }
}
