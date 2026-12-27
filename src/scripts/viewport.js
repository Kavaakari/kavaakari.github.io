export const initViewport = () => {
  const viewport = document.querySelector('.hero__viewport')

  if (!viewport) return

  let rafId = null

  const updateViewport = () => {
    const width = window.innerWidth

    let deviceType

    if (width < 768) {
      deviceType = 'Mobile'
    } else if (width < 1024) {
      deviceType = 'Tablet'
    } else if (width < 1440) {
      deviceType = 'Laptop'
    } else if (width < 2560) {
      deviceType = 'Desktop'
    } else {
      deviceType = 'Ultrawide'
    }
    
    const nextText = `[${width}px] / [${deviceType}]`
    if (viewport.textContent !== nextText) {
      viewport.textContent = nextText
    }
  }

  updateViewport()
  
  window.addEventListener('resize', () => {
    if (rafId) return
    rafId = requestAnimationFrame(() => {
      rafId = null
      updateViewport()
    })
  })
}