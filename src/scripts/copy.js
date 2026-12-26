export const initCopy = () => {
  const contactButton = document.querySelector('.contact__copy')
  const emailStatus = document.getElementById('email-status')

  if (!contactButton || !emailStatus) return
  
  const contactStatus = contactButton.querySelector('.contact__status')
  const contactEmail = contactButton.querySelector('.contact__email')

  if (!contactStatus || !contactEmail) return

  let timerId = null

  contactButton.addEventListener('click', async () => {
    const email = contactEmail.textContent.trim()
    try {
      await navigator.clipboard.writeText(email)
      contactStatus.textContent = 'Copied'
      emailStatus.textContent = 'Copying successful'
    } catch {
      contactStatus.textContent = 'Fail'
      emailStatus.textContent = 'Copy error'
    }
    clearTimeout(timerId)
    timerId = setTimeout(() => {
      contactStatus.textContent = 'Copy'
      emailStatus.textContent = ''
    }, 2000)
  })
}