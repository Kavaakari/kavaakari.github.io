export const initViewport = () => {
  const viewport = document.querySelector('.hero__viewport')

  if (!viewport) return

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

    viewport.textContent = `[${width}px] / [${deviceType}]`
  }

  updateViewport()
  
  window.addEventListener('resize', updateViewport)
}