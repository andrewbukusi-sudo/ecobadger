// Shared JS: nav toggle, reveal, theme toggle, random GIF alternation
const navToggle = document.querySelector('.nav-toggle')
const nav = document.getElementById('primary-nav')
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open')
    navToggle.setAttribute('aria-expanded', String(open))
  })
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      io.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach(el => io.observe(el))

// Theme toggle (persist in localStorage)
const themeToggle = document.getElementById('themeToggle')
const root = document.documentElement
const storedTheme = localStorage.getItem('theme')
if (storedTheme) root.setAttribute('data-theme', storedTheme)
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'bold' ? '' : 'bold'
    if (next) root.setAttribute('data-theme', next); else root.removeAttribute('data-theme')
    localStorage.setItem('theme', next)
    themeToggle.setAttribute('aria-pressed', next ? 'true' : 'false')
  })
}

// Random GIF alternation (header hero on pages that have it)
const gifA = document.getElementById('gifA')
const gifB = document.getElementById('gifB')
function rotateGifs(){
  if (!gifA || !gifB) return
  // Start with one randomly
  const first = Math.random() > 0.5 ? gifA : gifB
  const second = first === gifA ? gifB : gifA
  first.classList.add('active'); second.classList.remove('active')
  // swap at random intervals (4–7s)
  setInterval(() => {
    const active = gifA.classList.contains('active') ? gifA : gifB
    const next = active === gifA ? gifB : gifA
    next.style.transitionDelay = `${(Math.random()*0.8).toFixed(2)}s`
    active.classList.remove('active')
    next.classList.add('active')
  }, 4000 + Math.random()*3000)
}
rotateGifs()

// Contact form helper: if Formspree ID missing, fall back to mailto
const form = document.getElementById('projectForm')
if (form && form.action.includes('REPLACE_WITH_FORM_ID')) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = new FormData(form)
    const subject = encodeURIComponent('New Eco Badger Project Inquiry')
    const body = encodeURIComponent(
      `Name: ${data.get('name')}
Email: ${data.get('email')}
Phone: ${data.get('phone')||''}

Project Details:
${data.get('message')}`
    )
    window.location.href = `mailto:Ecohbadger@protonmail.com?subject=${subject}&body=${body}`
  })
}
