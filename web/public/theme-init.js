;(function () {
  try {
    var stored = window.localStorage.getItem('sec-lab-theme')
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored)
      return
    }
    var prefersLight =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: light)').matches
    document.documentElement.setAttribute(
      'data-theme',
      prefersLight ? 'light' : 'dark',
    )
  } catch {
    document.documentElement.setAttribute('data-theme', 'dark')
  }
})()
