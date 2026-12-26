export const initTerminal = () => {
  const commands = {
    '--stack': 'HTML5, SCSS/Sass (7-1 / BEM), JavaScript (ES6+), Vite, Git',
    '--status': 'Available for remote & freelance',
    '--contact': 'Email: vlad.petruk9@gmail.com\nLinkedIn: https://www.linkedin.com/in/vladyslav-petruk-ua/\nGitHub: https://github.com/Kavaakari',
  }

  const form = document.querySelector('.hero__form')
  const input = document.querySelector('.hero__input')
  const output = document.querySelector('.hero__output')
  const hints = document.querySelector('.hero__hints')

  if (!form || !input || !output || !hints) return
  
  const resetOutput = () => {
    output.innerHTML = 'Type a command (<span class="hero__flag">--stack</span>, <span class="hero__flag">--status</span>, <span class="hero__flag">--contact</span>) or click a button below.'
    output.classList.add('is-placeholder')
  }
  
  const runCommand = (cmd) => {
    input.value = ''
    if (cmd === 'clear') {
      resetOutput()
    } else {
      output.textContent = Object.hasOwn(commands, cmd) ? commands[cmd] : 'Command not found'
      output.classList.remove('is-placeholder')
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const cmd = input.value.trim().toLowerCase()
    input.value = ''

    if (cmd === '') return

    runCommand(cmd)
  })

  hints.addEventListener('click', (e) => {
    const button = e.target.closest('[data-cmd]')

    if (!button) return

    const cmd = button.dataset.cmd

    runCommand(cmd)
  })

  resetOutput()
}