const icons = {
  signal: '<svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor" aria-hidden="true"><rect x="0" y="6" width="2.2" height="4" rx="0.6"/><rect x="3.5" y="4" width="2.2" height="6" rx="0.6"/><rect x="7" y="2" width="2.2" height="8" rx="0.6"/><rect x="10.5" y="0" width="2.2" height="10" rx="0.6"/></svg>',
  wifi: '<svg width="12" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M1.5 4.2a10 10 0 0 1 13 0"/><path d="M4.2 7a6 6 0 0 1 7.6 0"/><circle cx="8" cy="10.2" r="1" fill="currentColor" stroke="none"/></svg>',
  battery: '<svg width="20" height="10" viewBox="0 0 24 12" fill="none" aria-hidden="true"><rect x="1" y="1" width="19" height="10" rx="2.5" stroke="currentColor" stroke-width="1.4"/><rect x="2.8" y="2.8" width="14" height="6.4" rx="1.2" fill="currentColor"/><path d="M21.5 4.2v3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  pin: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  back: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  navHome: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>',
  navDetail: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
  navBook: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  navProfile: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.6 5-5 8-5s6.2 1.4 8 5"/></svg>',
}

function renderStatusBar() {
  return `
    <div class="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-[11px] pb-1 text-[10px] font-semibold tracking-tight text-[#1a1520]">
      <span>9:41</span>
      <span class="flex items-center gap-1.5">${icons.signal}${icons.wifi}${icons.battery}</span>
    </div>
  `
}

function renderFloatingNav(activeTab) {
  const tabs = [
    { key: 'home', label: 'Home', icon: icons.navHome },
    { key: 'detail', label: 'Details', icon: icons.navDetail },
    { key: 'book', label: 'Book', icon: icons.navBook },
    { key: 'profile', label: 'Profile', icon: icons.navProfile },
  ]

  const items = tabs.map((t) => {
    const active = t.key === activeTab
    const cls = active ? 'text-[#e63946]' : 'text-[#8e95a3]'
    return `
      <button type="button" data-phone-tab="${t.key}" class="flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 py-1 text-[8.5px] font-bold transition-colors hover:text-[#e63946] ${cls}">
        ${t.icon}
        <span>${t.label}</span>
      </button>
    `
  }).join('')

  return `
    <div class="relative z-20 mt-auto bg-gradient-to-t from-white via-white/95 to-white/80 px-2.5 pt-1.5 pb-1.5">
      <div class="flex items-center justify-around rounded-[22px] border border-[#f0eef2] bg-white px-2 py-1 shadow-[0_6px_22px_rgba(26,21,32,0.09)]">
        ${items}
      </div>
      <div class="mx-auto mt-1.5 h-[3.5px] w-24 rounded-full bg-[#1a1520]/20"></div>
    </div>
  `
}

function homeScreenBody() {
  return `
    <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar bg-white">
      <div class="relative h-[138px] overflow-hidden bg-[#fff6f7]">
        <img src="/assets/search_screen_header_image_light.png" alt="" class="absolute inset-0 h-full w-full object-cover object-[76%_center]">
        <div class="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent"></div>
        <div class="relative flex h-full flex-col justify-center px-4 pt-6">
          <p class="text-[9.5px] font-semibold text-[#4b5563]">Good Afternoon,</p>
          <p class="mt-0.5 text-[22px] font-black leading-none tracking-[-0.04em] text-[#0f1b35]">DrPlus</p>
          <p class="mt-1 text-[8.5px] font-medium text-[#4b5563]">Your health, our priority</p>
        </div>
      </div>
      <div class="relative z-10 -mt-3 overflow-hidden">
        <img src="/assets/screens/app-services-feed.jpg" alt="DrPlus app Popular Services and Services for You screen" class="block w-full h-auto -mt-[8%]">
      </div>
    </div>
  `
}

function screenshotBody(src, alt) {
  return `
    <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar bg-white">
      <img src="${src}" alt="${alt}" class="block w-full h-auto">
    </div>
  `
}

function bookBody() {
  return `
    <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar bg-[#f8f9fc] px-3.5 pt-9 pb-2 flex flex-col gap-2">
      <div class="flex items-center gap-2">
        <button type="button" data-phone-tab="detail" class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#1a1520]">${icons.back}</button>
        <div>
          <p class="text-[14px] font-black leading-tight text-[#1a1520]">Confirm Booking</p>
          <p class="text-[8px] text-[#6b7280]">At-Home Service · Instant Dispatch</p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 rounded-2xl border border-[#eceff4] bg-white p-2.5 shadow-xs">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fef4e8] p-1.5">
          <img src="/assets/services/iv.png" alt="" class="h-full w-full object-contain">
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-extrabold text-[#1a1520]">Vitamin C IV - 4000mg</p>
          <p class="text-[8px] text-[#6b7280]">Direct Arrival · ~25 min</p>
        </div>
        <span class="rounded-full bg-[#dcfce7] px-2 py-0.5 text-[7.5px] font-bold text-[#15803d]">29% OFF</span>
      </div>

      <div class="rounded-2xl border border-[#eceff4] bg-white p-2.5 shadow-xs">
        <p class="text-[8px] font-bold uppercase tracking-wider text-[#9ca3af]">Delivering To</p>
        <div class="mt-1.5 flex items-center gap-2 text-[#1a1520]">
          <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#fff0ed] text-[#e63946]">${icons.pin}</span>
          <div class="min-w-0">
            <p class="truncate text-[9.5px] font-extrabold">Home · Dubai</p>
            <p class="truncate text-[7.5px] text-[#6b7280]">DHA-licensed clinician with sterilized kit</p>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-[#eceff4] bg-white p-2.5 shadow-xs">
        <div class="flex items-center justify-between">
          <p class="text-[8px] font-bold uppercase tracking-wider text-[#9ca3af]">Arrival Window</p>
          <span class="text-[8px] font-bold text-[#e63946]">Today</span>
        </div>
        <div class="mt-2 grid grid-cols-3 gap-1.5">
          <span class="rounded-lg bg-gradient-to-r from-[#e63946] to-[#6a0572] py-1.5 text-center text-[8px] font-bold text-white shadow-xs">25 mins</span>
          <span class="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] py-1.5 text-center text-[8px] font-semibold text-[#4b5563]">5:00 PM</span>
          <span class="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] py-1.5 text-center text-[8px] font-semibold text-[#4b5563]">7:30 PM</span>
        </div>
      </div>

      <div class="rounded-2xl border border-[#f2dfe2] bg-[#fff5f6] p-2.5">
        <div class="flex items-center justify-between text-[9px]">
          <span class="font-semibold text-[#6b7280]">Service Fee</span>
          <span><s class="text-[8px] text-[#9ca3af]">AED 699</s> <strong class="font-extrabold text-[#1a1520]">AED 499</strong></span>
        </div>
        <p class="mt-1 text-[7.5px] text-[#15803d] font-semibold">Save AED 200 · Upfront confirmation</p>
      </div>

      <button type="button" data-phone-tab="bookings" class="mt-auto w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#e63946] to-[#6a0572] py-2.5 text-center text-[10px] font-extrabold text-white shadow-[0_8px_18px_rgba(230,57,70,0.28)]">
        Confirm At-Home Visit →
      </button>
    </div>
  `
}

function bookingsBody() {
  return `
    <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar bg-[#f8f9fc] px-3.5 pt-9 pb-2 flex flex-col gap-2">
      <div>
        <p class="text-[16px] font-black tracking-tight text-[#1a1520]">My Bookings</p>
        <p class="text-[8px] text-[#6b7280]">Track visits, lab reports &amp; doctor notes</p>
      </div>

      <div class="flex rounded-full bg-[#eef0f5] p-0.5 text-[8px] font-bold">
        <span class="flex-1 rounded-full bg-gradient-to-r from-[#e63946] to-[#6a0572] py-1.5 text-center text-white">Upcoming</span>
        <span class="flex-1 py-1.5 text-center text-[#6b7280]">Completed</span>
        <span class="flex-1 py-1.5 text-center text-[#6b7280]">Reports</span>
      </div>

      <div class="rounded-2xl border border-[#f1cfd3] bg-white p-3 shadow-[0_6px_18px_rgba(230,57,70,0.08)]">
        <div class="flex items-center justify-between">
          <span class="inline-flex items-center gap-1 rounded-full bg-[#e8faf1] px-2 py-0.5 text-[7.5px] font-bold text-[#15803d]">
            <span class="h-1.5 w-1.5 rounded-full bg-[#16a34a]"></span> Clinician En Route
          </span>
          <span class="text-[8px] font-bold text-[#6b7280]">ETA 25 min</span>
        </div>
        <div class="mt-2.5 flex items-center gap-2.5">
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fef4e8] p-1">
            <img src="/assets/services/iv.png" alt="" class="h-full w-full object-contain">
          </div>
          <div class="min-w-0">
            <p class="text-[10px] font-extrabold text-[#1a1520]">Vitamin C IV - 4000mg</p>
            <p class="truncate text-[7.5px] text-[#6b7280]">Home · Dubai · Sterilized Kit</p>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-[#eceff4] bg-white p-3 shadow-xs">
        <div class="flex items-center justify-between">
          <span class="inline-flex items-center gap-1 rounded-full bg-[#f3f4f6] px-2 py-0.5 text-[7.5px] font-bold text-[#4b5563]">
            ${icons.check} Completed
          </span>
          <span class="text-[8px] text-[#9ca3af]">Report Ready</span>
        </div>
        <div class="mt-2 flex items-center gap-2.5">
          <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#fff0ed] p-1">
            <img src="/assets/services/blood-test.png" alt="" class="h-full w-full object-contain">
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-[9.5px] font-extrabold text-[#1a1520]">Basic Wellness Checkup</p>
            <p class="text-[7.5px] text-[#6b7280]">108 parameters · Saved in Reports</p>
          </div>
        </div>
      </div>

      <button type="button" data-phone-tab="home" class="mt-auto w-full cursor-pointer rounded-xl border border-[#e5e7eb] bg-white py-2 text-center text-[9px] font-extrabold text-[#e63946] hover:bg-[#fff8f7]">
        Browse All Services
      </button>
    </div>
  `
}

const interactiveScreens = {
  home: {
    tab: 'home',
    render: () => homeScreenBody(),
  },
  detail: {
    tab: 'detail',
    render: () => screenshotBody('/assets/screens/app-service-detail.jpg', 'DrPlus app Vitamin C IV service detail screen'),
  },
  book: {
    tab: 'book',
    render: () => bookBody(),
  },
  bookings: {
    tab: 'book',
    render: () => bookingsBody(),
  },
  profile: {
    tab: 'profile',
    render: () => screenshotBody('/assets/screens/app-profile-hub.jpg', 'DrPlus app Profile, Gold Member rewards, and Reports screen'),
  },
}

export function renderPhoneScreen(screenKey) {
  const def = interactiveScreens[screenKey] || interactiveScreens.home
  return `
    <div class="dynamic-island"><span class="dynamic-island-lens"></span></div>
    ${renderStatusBar()}
    ${def.render()}
    ${renderFloatingNav(def.tab)}
  `
}

function wrapInHardwareShell(innerHtml, ariaLabel) {
  return `
    <div class="iphone-shell" role="img" aria-label="${ariaLabel}">
      <span class="iphone-btn-action" aria-hidden="true"></span>
      <span class="iphone-btn-vol-up" aria-hidden="true"></span>
      <span class="iphone-btn-vol-down" aria-hidden="true"></span>
      <span class="iphone-btn-power" aria-hidden="true"></span>
      <div class="iphone-bezel">
        <div class="iphone-screen">
          ${innerHtml}
        </div>
      </div>
    </div>
  `
}

export function renderPhoneFrame(screenKey, { ariaLabel = 'Interactive DrPlus mobile app preview' } = {}) {
  return wrapInHardwareShell(renderPhoneScreen(screenKey), ariaLabel)
}

export function renderHomeScreenshotFrame(alt = 'DrPlus Home screen with header, Popular Services, and Recommended packages') {
  const inner = `
    <div class="dynamic-island"><span class="dynamic-island-lens"></span></div>
    ${renderStatusBar()}
    ${homeScreenBody()}
    <div class="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-[3.5px] w-24 -translate-x-1/2 rounded-full bg-[#1a1520]/25"></div>
  `
  return wrapInHardwareShell(inner, alt)
}

export function renderScreenshotFrame(src, alt) {
  const inner = `
    <div class="dynamic-island"><span class="dynamic-island-lens"></span></div>
    ${renderStatusBar()}
    <img src="${src}" alt="${alt}" class="h-full w-full object-cover object-top" loading="lazy">
    <div class="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-[3.5px] w-24 -translate-x-1/2 rounded-full bg-[#1a1520]/25"></div>
  `
  return wrapInHardwareShell(inner, alt)
}
