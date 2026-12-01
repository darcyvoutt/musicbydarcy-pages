document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear()
})

document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const main = gallery.querySelector('.gallery__main')
  const buttons = gallery.querySelectorAll('.gallery__thumbs button')

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img')
      main.src = img.src
      main.alt = `Studio Assist ${img.alt}`
      buttons.forEach((b) => b.classList.toggle('is-active', b === button))
    })
  })
})
