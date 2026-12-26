export const initProjects = () => {
  const filtersContainer = document.querySelector('.projects__filters')
  const filterButtons = document.querySelectorAll('.projects__filter')
  const projectCards = document.querySelectorAll('.projects__card')
  const projectsStatus = document.getElementById('projects-status')

  if (!filtersContainer || filterButtons.length === 0 || projectCards.length === 0 || !projectsStatus) return

  projectCards.forEach((card, index) => {
    card.style.viewTransitionName = 'project' + index
  })

  filtersContainer.addEventListener('click', (event) => {
    const button = event.target.closest('.projects__filter')

    if (!button) return

    if (button.getAttribute('aria-pressed') === 'true') return

    filterButtons.forEach((btn) => {
      if (btn === button) {
        btn.setAttribute('aria-pressed', 'true')
      } else {
        btn.setAttribute('aria-pressed', 'false')
      }
    })

    const filter = button.dataset.filter

    const switchProjectCards = () => {
      let status = 0
      projectCards.forEach((card) => {
        if (filter === 'all' || card.dataset.project === filter) {
          card.hidden = false
          status += 1
        } else {
          card.hidden = true
        }
      })
      projectsStatus.textContent = `Projects shown: ${status} in ${filter}`
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || reduce) {
      switchProjectCards()
    } else {
      document.startViewTransition(switchProjectCards)
    }
  })
}