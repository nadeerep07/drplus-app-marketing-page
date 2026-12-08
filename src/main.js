import './styles.css'
import { renderHomeScreenshotFrame, renderPhoneFrame, renderPhoneScreen, renderScreenshotFrame } from './appScreens.js'

const menuButton = document.querySelector('#menu-button')
const mobileMenu = document.querySelector('#mobile-menu')

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden')
    mobileMenu.classList.toggle('hidden', isOpen)
    menuButton.setAttribute('aria-expanded', String(!isOpen))
    menuButton.textContent = isOpen ? '☰' : '×'
  })

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden')
      menuButton.setAttribute('aria-expanded', 'false')
      menuButton.textContent = '☰'
    })
  })
}

// Scroll reveal
const revealItems = document.querySelectorAll('.reveal')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.08 })
  revealItems.forEach((el) => observer.observe(el))
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'))
}

// Hero interactive realistic iPhone
const heroMount = document.querySelector('#hero-phone-mount')

function setHeroScreen(screenKey) {
  if (!heroMount) return
  const screenEl = heroMount.querySelector('.iphone-screen')
  if (!screenEl) return
  screenEl.innerHTML = renderPhoneScreen(screenKey)
}

if (heroMount) {
  heroMount.innerHTML = renderPhoneFrame('home', {
    ariaLabel: 'Interactive DrPlus mobile app preview',
  })

  heroMount.addEventListener('click', (event) => {
    const target = event.target.closest('[data-phone-tab]')
    if (!target) return
    setHeroScreen(target.dataset.phoneTab)
  })
}

// Subtle hardware tilt on desktop
const heroStage = document.querySelector('#hero-stage')
if (heroStage && heroMount) {
  heroStage.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 960) return
    const phone = heroMount.querySelector('.iphone-shell')
    if (!phone) return
    const box = heroStage.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    phone.style.transform = `rotateY(${x * -10}deg) rotateX(${y * 7}deg) translateY(-4px)`
  })

  heroStage.addEventListener('pointerleave', () => {
    const phone = heroMount.querySelector('.iphone-shell')
    if (phone) phone.style.transform = ''
  })
}

// Real 3-phone showcase in #features
const featuresPhones = document.querySelector('#features-phones')
if (featuresPhones) {
  featuresPhones.innerHTML = [
    renderHomeScreenshotFrame('DrPlus Home screen showing header banner, Popular Services, and Recommended packages'),
    renderScreenshotFrame('/assets/screens/app-service-detail.jpg', 'DrPlus Vitamin C IV service detail screen with upfront AED pricing and 25 min arrival'),
    renderScreenshotFrame('/assets/screens/app-profile-hub.jpg', 'DrPlus Profile hub showing Gold Member points, Reports, and My Bookings'),
  ].join('')
}

// 2-phone booking & tracking showcase in #how-it-works
const workflowPhones = document.querySelector('#workflow-phones')
if (workflowPhones) {
  workflowPhones.innerHTML = [
    renderPhoneFrame('book', { ariaLabel: 'DrPlus at-home booking confirmation screen' }),
    renderPhoneFrame('bookings', { ariaLabel: 'DrPlus My Bookings tracking screen' }),
  ].join('')
}
