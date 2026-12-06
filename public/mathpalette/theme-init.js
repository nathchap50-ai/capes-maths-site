// Applique le thème avant le premier rendu pour éviter tout flash.
// Fichier externe et non bloc en ligne : la politique de sécurité (CSP) interdit les scripts en ligne.
;(function () {
  var theme = 'system'
  var accent = 'blue'
  try {
    var raw = localStorage.getItem('mathpalette.settings')
    var data = raw ? JSON.parse(raw).data : null
    if (data && data.theme) theme = data.theme
    if (data && data.accent) accent = data.accent
  } catch {
    // Préférences illisibles : les valeurs par défaut s'appliquent.
  }
  var dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document.documentElement.dataset.accent = accent
})()
