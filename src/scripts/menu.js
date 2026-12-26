export const initMenu = () => {
  const burgerButton = document.querySelector('.burger')
  const menu = document.querySelector('.menu')

  if (!burgerButton || !menu) return
  
  const desktopMedia = window.matchMedia('(min-width: 48em)')
  const menuLinks = menu.querySelectorAll('.menu__link')
  const isMenuOpen = () => burgerButton.getAttribute('aria-expanded') === 'true'

  const closeMenu = () => {
    burgerButton.setAttribute('aria-expanded', 'false')
    menu.classList.remove('is-open')
  }

  const openMenu = () => {
    burgerButton.setAttribute('aria-expanded', 'true')
    menu.classList.add('is-open')
  }

  burgerButton.addEventListener('click', () => {
    if (isMenuOpen()) {
      closeMenu()
    } else {
      openMenu()
    }
  })

  document.addEventListener('keydown', (event) => {
    const isExpanded = isMenuOpen()
    
    if (event.key === 'Escape' && isExpanded) {
      closeMenu()
      burgerButton.focus()
    }
  })

  document.addEventListener('click', (event) => {
    const isExpanded = isMenuOpen()

    if (!isExpanded) return

    const isClickInsideMenu = menu.contains(event.target)
    const isClickOnBurger = burgerButton.contains(event.target)

    if (!isClickInsideMenu && !isClickOnBurger) {
      closeMenu()
    }
  })

  desktopMedia.addEventListener('change', (event) => {
    if(event.matches) {
      closeMenu()
    }
  })

  menuLinks.forEach((link) => {
    link.addEventListener('click', closeMenu)
  })
}