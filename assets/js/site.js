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
        var groep = document.getElementById(k.dataset.groep)
        groep.classList.toggle('actief', actief)
        groep.classList.toggle('gekozen', actief)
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
    // Na sluitingstijd staat er wanneer de salon weer opengaat.
    var nu = new Intl.DateTimeFormat('nl-BE', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Brussels' }).format(new Date())
    var regel = 'Vandaag open tot ' + tijd.split(' tot ')[1]
    if (!open || nu >= tijd.split(' tot ')[1]) {
      for (var i = 1; i < 8; i++) {
        var d = (dagen.indexOf(dag) + i) % 7
        var t = uren.querySelector('[data-dagen~="' + d + '"]').nextElementSibling.textContent
        if (t.indexOf(' tot ') > -1) {
          regel = 'Nu gesloten. ' + (i === 1 ? 'Morgen' : dagen[d][0].toUpperCase() + dagen[d].slice(1)) + ' open om ' + t.split(' tot ')[0]
          break
        }
      }
    }
    document.querySelector('.start-vandaag').textContent = regel
  }

  // Lijn onder de vaste kop zodra je scrolt.
  var kop = document.querySelector('body > header')
  if (kop) {
    var lijn = function () { kop.classList.toggle('gescrold', window.scrollY > 8) }
    window.addEventListener('scroll', lijn, { passive: true })
    lijn()
  }

  // Blokken schuiven binnen. Alleen wat bij het laden nog onder het scherm staat, wordt eerst verborgen.
  if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    var kijker = new IntersectionObserver(function (rijen) {
      rijen.forEach(function (r) {
        // Ook tonen wat je al voorbij bent, bijvoorbeeld na een sprong via het menu.
        if (!r.isIntersecting && r.boundingClientRect.top > 0) return
        r.target.classList.add('kwam')
        r.target.classList.remove('komt')
        kijker.unobserve(r.target)
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('main h2, .prijzen-vak, .werk figure, .layla > *, .review, .vragen > div, .bezoek > *, .soort, .weten > *').forEach(function (el) {
      if (el.parentElement.closest('.komt')) return
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.style.setProperty('--wacht', (Array.prototype.indexOf.call(el.parentElement.children, el) % 3) * 0.08 + 's')
      el.classList.add('komt')
      kijker.observe(el)
    })
  }
})()
