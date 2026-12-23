(function () {
  // Menuscherm op gsm. <dialog> regelt Escape en zet de focus terug op de menuknop.
  var menu = document.getElementById('menu')
  var menuknop = document.querySelector('.menuknop[aria-haspopup]')
  if (menu && menuknop) {
    menuknop.addEventListener('click', function () { menu.showModal() })
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) menu.close()
    })
    window.matchMedia('(min-width: 700px)').addEventListener('change', function (e) {
      if (e.matches && menu.open) menu.close()
    })
  }

  // Groepen bij de prijzen.
  var knoppen = document.querySelectorAll('.groepen button')
  knoppen.forEach(function (knop) {
    knop.addEventListener('click', function () {
      knoppen.forEach(function (k) {
        var actief = k === knop
        k.setAttribute('aria-pressed', actief)
        document.getElementById(k.dataset.groep).classList.toggle('actief', actief)
      })
    })
  })

  // "Vandaag" komt uit de urentabel in de HTML. data-dagen: 0 is zondag.
  var uren = document.querySelector('.uren')
  if (uren) {
    var dagen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
    var dag = new Intl.DateTimeFormat('nl-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date())
    var rij = uren.querySelector('[data-dagen~="' + dagen.indexOf(dag) + '"]')
    var tijd = rij.nextElementSibling.textContent
    var open = tijd.indexOf(' tot ') > -1
    uren.querySelector('dt.vandaag').textContent = open ? 'Vandaag, ' + dag : 'Vandaag'
    uren.querySelector('dd.vandaag').textContent = open ? tijd : 'gesloten'
    document.querySelector('.start-vandaag').textContent = open ? 'Vandaag open tot ' + tijd.split(' tot ')[1] : 'Vandaag gesloten'
  }
})()
