import * as THREE from 'three'
import './style.css'

const slides = [
  {
    theme: 'sky',
    kicker: '',
    title: 'WordPress\n& Elementor',
    body: 'Mengenal fondasi website dan bagaimana cara membangunnya.',
    visual: 'cover',
  },
  {
    theme: 'paper',
    kicker: '01 / DASAR',
    title: 'Apa itu website?',
    body: 'Kumpulan halaman digital yang saling terhubung dan diakses lewat internet menggunakan domain.',
    points: ['Memuat teks, gambar, video, dan tautan', 'Dibuka melalui browser', 'Contoh: Situs Resmi Universitas Teknologi Yogyakarta'],
    image: '/images/website-uty.png',
    alt: 'Tampilan website Universitas Teknologi Yogyakarta',
    visual: 'image',
  },
  {
    theme: 'gray',
    kicker: '02 / JENIS WEBSITE',
    title: 'Statis atau dinamis?',
    body: 'Bedanya ada pada bagaimana konten berubah dan dikelola.',
    split: [
      { title: 'Statis', text: 'Informasi relatif tetap, seperti halaman profil perusahaan.', color: 'mint' },
      { title: 'Dinamis', text: 'Konten dapat diperbarui, seperti toko online atau portal berita.', color: 'lavender' },
    ],
    visual: 'split',
  },
  {
    theme: 'sky',
    kicker: '03 / FONDASI ONLINE',
    title: 'Domain + hosting',
    body: 'Dua hal yang membuat website punya alamat dan tempat untuk tinggal di internet.',
    split: [
      { title: 'Domain', text: 'Alamat website, misalnya tokosaya.com atau blog.tokosaya.com.', color: 'sun' },
      { title: 'Hosting', text: 'Tempat menyimpan file dan database agar website dapat diakses online.', color: 'ember' },
    ],
    note: 'Pilihan hosting yang umum: shared hosting, VPS (Virtual Private Server), dan cloud hosting.',
    visual: 'split',
  },
  {
    theme: 'paper',
    kicker: '04 / PENGELOLAAN KONTEN',
    title: 'Kenalan dengan CMS',
    body: 'Content Management System membantu membuat dan mengelola website tanpa menulis semua kode secara manual.',
    points: ['Tambah halaman dan konten', 'Atur tampilan dan media', 'Contoh: WordPress, Joomla, Drupal, Wix'],
    visual: 'list',
  },
  {
    theme: 'gray',
    kicker: '05 / CMS POPULER',
    title: 'WordPress',
    body: 'CMS open-source untuk membuat beragam jenis website dengan tema dan plugin.',
    points: ['Dashboard untuk mengelola situs', 'Tema untuk pilihan tampilan', 'Plugin untuk menambah fungsi', 'Komunitas dan ekosistem yang luas'],
    visual: 'wordmark',
  },
  {
    theme: 'lavender',
    kicker: '06 / DESAIN VISUAL',
    title: 'Elementor',
    body: 'Plugin WordPress untuk menyusun halaman secara visual dengan editor drag-and-drop.',
    points: ['Pratinjau perubahan secara langsung', 'Susun teks, gambar, video, tombol, dan form', 'Mulai dari template yang tersedia', 'Kompatibel dengan hampir semua tema WordPress'],
    visual: 'list',
  },
  {
    theme: 'paper',
    kicker: '07 / TAMPILAN & FUNGSI',
    title: 'Theme & plugin',
    body: 'Keduanya memperluas website, tetapi mengerjakan hal yang berbeda.',
    split: [
      { title: 'Theme', text: 'Mengatur tampilan: warna, font, dan layout.', color: 'blue' },
      { title: 'Plugin', text: 'Menambah fungsionalitas: formulir, SEO, galeri, dan lainnya.', color: 'sun' },
    ],
    note: 'Contoh plugin: Elementor, Yoast SEO / Rank Math, Contact Form 7, LiteSpeed Cache.',
    visual: 'split',
  },
  {
    theme: 'sky',
    kicker: '08 / MENGATUR WEBSITE',
    title: 'Subdomain & cPanel',
    body: 'Dua istilah yang sering dijumpai saat mengelola website dan hosting.',
    split: [
      { title: 'Subdomain', text: 'Area terpisah dari domain utama, misalnya blog.tokosaya.com.', color: 'violet' },
      { title: 'cPanel', text: 'Panel web untuk mengelola file, database, email, domain, dan backup.', color: 'mint' },
    ],
    note: 'cPanel juga dapat membantu instalasi WordPress dan menampilkan statistik server.',
    visual: 'split',
  },
  {
    theme: 'gray',
    kicker: '09 / ANATOMI WEBSITE',
    title: 'Header',
    body: 'Bagian atas website yang membantu pengunjung mengenali situs dan menemukan navigasi.',
    points: ['Logo atau nama brand', 'Menu navigasi', 'Pencarian atau tombol aksi bila diperlukan'],
    image: '/images/header.png',
    alt: 'Contoh bagian header website',
    visual: 'image',
  },
  {
    theme: 'paper',
    kicker: '10 / ANATOMI WEBSITE',
    title: 'Main content',
    body: 'Bagian inti yang menyampaikan informasi utama sesuai tujuan website.',
    points: ['Profil: cerita dan layanan', 'Toko: produk dan kategori', 'Portal berita: artikel dan topik'],
    image: '/images/main.png',
    alt: 'Contoh area main content website',
    visual: 'image',
  },
  {
    theme: 'lavender',
    kicker: '11 / ANATOMI WEBSITE',
    title: 'Footer',
    body: 'Bagian penutup yang mengumpulkan informasi pendukung dan tautan penting.',
    points: ['Kontak dan alamat', 'Tautan navigasi atau media sosial', 'Informasi hak cipta dan kebijakan'],
    image: '/images/footer.png',
    alt: 'Contoh bagian footer website',
    visual: 'image',
  },
  {
    theme: 'sky',
    kicker: 'RANGKUMAN',
    title: 'Satu website, banyak bagian',
    body: 'Domain menjadi alamat. Hosting menyimpan situs. WordPress mengelola konten. Elementor membantu menyusun halaman.',
    points: ['Header mengarahkan', 'Main menyampaikan', 'Footer melengkapi'],
    visual: 'recap',
  },
  {
    theme: 'sun',
    kicker: 'AYO BERLATIH',
    title: "LET'S\nPRACTICE",
    body: 'Saatnya mencoba menyusun halaman website dengan WordPress dan Elementor.',
    image: '/images/meme.jpg',
    imageWidth: 534,
    imageHeight: 523,
    imageSize: 'small',
    alt: 'Meme wajah tersenyum dengan tulisan “CIHUYY”',
    visual: 'image',
  },
]

const ribbonPresets = [
  [{ color: '#4da2ff', x: -0.35, y: 0.18, angle: -0.08, scale: 1.05 }, { color: '#55db9c', x: 2.45, y: 1.38, angle: 0.36, scale: 0.52 }],
  [{ color: '#5c4ade', x: 2.65, y: 0.35, angle: 0.55, scale: 0.62 }, { color: '#4da2ff', x: -2.5, y: -1.25, angle: -0.22, scale: 0.58 }],
  [{ color: '#55db9c', x: -2.5, y: 1.25, angle: 0.38, scale: 0.57 }, { color: '#ffd731', x: 2.15, y: -1.35, angle: -0.55, scale: 0.6 }, { color: '#4da2ff', x: 0.1, y: 1.9, angle: 0.08, scale: 0.36 }],
  [{ color: '#fb4903', x: 2.55, y: 1.05, angle: -0.48, scale: 0.63 }, { color: '#4da2ff', x: -2.7, y: -1.05, angle: 0.5, scale: 0.66 }],
  [{ color: '#5c4ade', x: -2.45, y: -1.25, angle: 0.26, scale: 0.68 }, { color: '#e9ccff', x: 2.35, y: 1.1, angle: -0.3, scale: 0.56 }],
  [{ color: '#4da2ff', x: 2.4, y: 1.2, angle: -0.52, scale: 0.7 }, { color: '#ffd731', x: -2.5, y: -1.35, angle: 0.18, scale: 0.48 }, { color: '#fb4903', x: 0, y: 1.95, angle: 0.4, scale: 0.32 }],
  [{ color: '#55db9c', x: 2.65, y: -1.15, angle: 0.5, scale: 0.62 }, { color: '#5c4ade', x: -2.55, y: 1.2, angle: -0.38, scale: 0.59 }],
  [{ color: '#ffd731', x: -2.55, y: 1.25, angle: -0.5, scale: 0.6 }, { color: '#4da2ff', x: 2.55, y: -1.2, angle: 0.42, scale: 0.63 }],
  [{ color: '#fb4903', x: 2.5, y: 1.15, angle: 0.25, scale: 0.62 }, { color: '#55db9c', x: -2.5, y: -1.2, angle: -0.5, scale: 0.65 }, { color: '#5c4ade', x: 0.1, y: 1.95, angle: 0.12, scale: 0.3 }],
  [{ color: '#4da2ff', x: -2.6, y: -1.15, angle: -0.4, scale: 0.62 }, { color: '#e9ccff', x: 2.55, y: 1.25, angle: 0.48, scale: 0.65 }],
  [{ color: '#5c4ade', x: 2.5, y: -1.15, angle: -0.48, scale: 0.62 }, { color: '#ffd731', x: -2.55, y: 1.2, angle: 0.35, scale: 0.6 }],
  [{ color: '#55db9c', x: -2.5, y: 1.2, angle: 0.42, scale: 0.63 }, { color: '#fb4903', x: 2.6, y: -1.2, angle: -0.4, scale: 0.58 }, { color: '#4da2ff', x: 0, y: 1.95, angle: 0.1, scale: 0.33 }],
  [{ color: '#4da2ff', x: 0, y: -1.85, angle: 0.1, scale: 0.75 }, { color: '#5c4ade', x: -2.6, y: 1.15, angle: -0.42, scale: 0.55 }, { color: '#55db9c', x: 2.55, y: 1.2, angle: 0.4, scale: 0.55 }],
  [{ color: '#fb4903', x: -2.55, y: 1.2, angle: 0.48, scale: 0.6 }, { color: '#4da2ff', x: 2.55, y: -1.15, angle: -0.46, scale: 0.65 }, { color: '#5c4ade', x: 0, y: 1.95, angle: 0.1, scale: 0.31 }],
]

const app = document.querySelector('#app')
app.innerHTML = `
  <canvas id="scene" aria-hidden="true"></canvas>
  <canvas id="coin-scene" aria-hidden="true"></canvas>
  <div class="deck-shell">
    <section class="stage" aria-label="Slide presentasi">
    <div class="slide-content" id="slide-content" tabindex="-1" aria-live="polite" aria-atomic="true"></div>
    </section>
    <footer class="deck-controls">
      <div class="control-row">
        <div class="control-buttons">
          <button class="nav-button" id="previous-slide" type="button" aria-label="Slide sebelumnya">←</button>
          <button class="nav-button nav-button--next" id="next-slide" type="button" aria-label="Slide berikutnya">→</button>
        </div>
      </div>
    </footer>
  </div>
  <div class="print-deck" id="print-deck" aria-hidden="true"></div>
  <nav class="slide-dock" id="slide-dock" aria-label="Pilih slide">
    <div class="slide-dock__panel" id="slide-dock-panel" aria-hidden="true" inert>
      <div class="slide-dock__cards">
        ${slides.map((slide, index) => `<button class="slide-nav-card" type="button" data-slide-index="${index}" data-theme="${slide.theme}" aria-label="Buka slide ${index + 1}: ${slide.title.replaceAll('\n', ' ')}"${index === 0 ? ' aria-current="step"' : ''}>
          <span class="slide-nav-card__number">${String(index + 1).padStart(2, '0')}</span>
          <span class="slide-nav-card__title">${slide.title.replaceAll('\n', ' ')}</span>
        </button>`).join('')}
      </div>
    </div>
    <button class="slide-dock__sensor" id="slide-dock-sensor" type="button" aria-label="Buka navigasi slide" aria-expanded="false" aria-controls="slide-dock-panel">
      <span class="visually-hidden">Buka navigasi slide</span>
    </button>
  </nav>
`

const slideContent = document.querySelector('#slide-content')
const previousButton = document.querySelector('#previous-slide')
const nextButton = document.querySelector('#next-slide')
const coinMotionToggle = document.querySelector('#coin-motion-toggle')
const slideDock = document.querySelector('#slide-dock')
const slideDockPanel = document.querySelector('#slide-dock-panel')
const slideDockSensor = document.querySelector('#slide-dock-sensor')
const slideNavCards = [...document.querySelectorAll('.slide-nav-card')]
const slideNavScroller = document.querySelector('.slide-dock__cards')
let currentSlide = 0
let transitionLock = false
let transitionFrame
const transitionPatterns = ['hinge', 'zoom', 'curtain', 'drop', 'roll', 'split', 'flip', 'rise', 'spiral', 'sweep', 'fold', 'burst', 'ripple']

const renderSlide = (slide, index) => {
  const points = slide.points
    ? `<ul class="point-list">${slide.points.map((point, pointIndex) => `<li class="animate-in" style="--stagger-index:${pointIndex + 3}">${point}</li>`).join('')}</ul>`
    : ''
  const split = slide.split
    ? `<div class="split-layout">${slide.split.map((item, itemIndex) => `
      <article class="topic-sticker topic-sticker--${item.color} animate-in" style="--stagger-index:${itemIndex + 3};--sticker-tilt:${itemIndex === 0 ? '-2deg' : '2deg'}">
        <span class="topic-sticker__index">0${itemIndex + 1}</span>
        <h3>${item.title}</h3><p>${item.text}</p>
      </article>`).join('')}</div>`
    : ''
  const image = slide.image
    ? `<figure class="slide-figure${slide.imageSize === 'small' ? ' slide-figure--small' : ''} animate-in" style="--stagger-index:5"><img src="${slide.image}" alt="${slide.alt}" width="${slide.imageWidth ?? 1000}" height="${slide.imageHeight ?? 620}" style="--image-ratio:${slide.imageWidth ?? 1000} / ${slide.imageHeight ?? 620}" ${index > 1 ? 'loading="lazy"' : 'fetchpriority="high"'} /></figure>`
    : ''
  const visual = slide.visual === 'cover'
    ? '<div class="cover-stickers" aria-hidden="true"><span class="sticker sticker--ember animate-in" style="--stagger-index:4">WEB</span><span class="sticker sticker--sun animate-in" style="--stagger-index:5">.com</span><span class="sticker sticker--violet animate-in" style="--stagger-index:6">CMS</span></div>'
    : slide.visual === 'wordmark'
      ? '<div class="wordmark-art animate-in" style="--stagger-index:6" aria-hidden="true"><span>W</span><i>PRESS</i></div>'
      : slide.visual === 'recap'
        ? '<div class="recap-chain" aria-label="Alur ringkas website"><span class="animate-in" style="--stagger-index:3">DOMAIN</span><b class="animate-in" style="--stagger-index:4">+</b><span class="animate-in" style="--stagger-index:5">HOSTING</span><b class="animate-in" style="--stagger-index:6">→</b><span class="animate-in" style="--stagger-index:7">WORDPRESS</span><b class="animate-in" style="--stagger-index:8">→</b><span class="animate-in" style="--stagger-index:9">HALAMAN</span></div>'
        : ''

  slideContent.className = `slide-content slide-content--${slide.visual}`
  slideContent.innerHTML = `
    <div class="slide-copy">
      <p class="slide-kicker animate-in" style="--stagger-index:0">${slide.kicker}</p>
      <h1 class="animate-in" style="--stagger-index:1">${slide.title.replaceAll('\n', '<br>')}</h1>
      <p class="slide-body animate-in" style="--stagger-index:2">${slide.body}</p>
      ${points}${split}${slide.note ? `<p class="slide-note animate-in" style="--stagger-index:6">${slide.note}</p>` : ''}
    </div>
    ${image}${visual}
    <span class="slide-orbit slide-orbit--one" aria-hidden="true"></span>
    <span class="slide-orbit slide-orbit--two" aria-hidden="true"></span>
  `
  app.dataset.theme = slide.theme
  previousButton.disabled = index === 0
  nextButton.disabled = index === slides.length - 1
  slideNavCards.forEach((card, cardIndex) => {
    if (cardIndex === index) card.setAttribute('aria-current', 'step')
    else card.removeAttribute('aria-current')
  })
  document.title = `${slide.title.replace('\n', ' ')} | WordPress & Elementor`
}

const goToSlide = (nextIndex, direction = 1) => {
  if (transitionLock || nextIndex < 0 || nextIndex >= slides.length || nextIndex === currentSlide) return
  transitionLock = true
  cancelAnimationFrame(transitionFrame)
  const pattern = transitionPatterns[Math.min(Math.max(nextIndex - 1, 0), transitionPatterns.length - 1)]
  slideContent.dataset.transition = pattern
  slideContent.style.setProperty('--travel-direction', String(direction))
  slideContent.classList.remove('is-entering')
  slideContent.classList.add('is-leaving')

  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : 720
  window.setTimeout(() => {
    currentSlide = nextIndex
    renderSlide(slides[currentSlide], currentSlide)
    slideContent.style.setProperty('--travel-direction', String(direction))
    slideContent.classList.add('is-entering')
    animateRibbons(currentSlide, direction)
    window.setTimeout(() => {
      slideContent.classList.remove('is-entering')
      transitionLock = false
    }, duration)
  }, duration * 0.42)
}

let dockPinnedOpen = false
let suppressDockFocus = false
const setDockOpen = (open, pinned = false) => {
  dockPinnedOpen = open && pinned
  slideDock.classList.toggle('is-open', open)
  slideDockSensor.setAttribute('aria-expanded', String(open))
  slideDockPanel.setAttribute('aria-hidden', String(!open))
  slideDockPanel.inert = !open
}

slideDockSensor.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') setDockOpen(true)
})
slideDock.addEventListener('pointerleave', () => {
  if (!dockPinnedOpen && !slideDock.contains(document.activeElement)) setDockOpen(false)
})
slideDock.addEventListener('focusin', () => {
  if (suppressDockFocus) {
    suppressDockFocus = false
    return
  }
  setDockOpen(true)
})
slideDock.addEventListener('focusout', (event) => {
  if (!dockPinnedOpen && !slideDock.contains(event.relatedTarget)) setDockOpen(false)
})
slideDockSensor.addEventListener('click', (event) => {
  if (event.detail > 0 && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    setDockOpen(true)
    return
  }
  if (event.detail === 0) {
    setDockOpen(!dockPinnedOpen, !dockPinnedOpen)
    return
  }
  setDockOpen(!slideDock.classList.contains('is-open'), true)
})
slideNavScroller.addEventListener('wheel', (event) => {
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
  event.preventDefault()
  const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
    ? 16
    : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
      ? slideNavScroller.clientWidth
      : 1
  slideNavScroller.scrollBy({ left: -event.deltaY * unit, behavior: 'smooth' })
}, { passive: false })
slideDock.addEventListener('click', (event) => {
  const card = event.target.closest('.slide-nav-card')
  if (!card) return
  const nextIndex = Number(card.dataset.slideIndex)
  setDockOpen(false)
  goToSlide(nextIndex, nextIndex > currentSlide ? 1 : -1)
  slideContent.focus()
})
window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !slideDock.classList.contains('is-open')) return
  dockPinnedOpen = false
  setDockOpen(false)
  suppressDockFocus = document.activeElement !== slideDockSensor
  slideDockSensor.focus()
})

previousButton.addEventListener('click', () => goToSlide(currentSlide - 1, -1))
nextButton.addEventListener('click', () => goToSlide(currentSlide + 1, 1))
window.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === ' ' && event.target instanceof HTMLButtonElement) return
  if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
    event.preventDefault()
    goToSlide(currentSlide + 1, 1)
  }
  if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
    event.preventDefault()
    goToSlide(currentSlide - 1, -1)
  }
  if (event.key === 'Home') goToSlide(0, -1)
  if (event.key === 'End') goToSlide(slides.length - 1, 1)
})

renderSlide(slides[0], 0)

const printDeck = document.querySelector('#print-deck')
window.addEventListener('beforeprint', () => {
  const activeSlide = currentSlide
  printDeck.replaceChildren()
  slides.forEach((slide, index) => {
    renderSlide(slide, index)
    const page = document.createElement('section')
    page.className = `print-page print-page--${slide.theme}`
    page.append(slideContent.cloneNode(true))
    printDeck.append(page)
  })
  currentSlide = activeSlide
  renderSlide(slides[activeSlide], activeSlide)
})
window.addEventListener('afterprint', () => printDeck.replaceChildren())

const canvas = document.querySelector('#scene')
let renderer
let coinRenderer
let scene
let camera
let ribbonMeshes = []
let resizeScene = () => {}
let coinScene
let coinCamera
let coinGroups = []
let coinFrame = null
const coinTimers = []
const coinFlights = []
let coinPaused = false
let coinReducedMotion = false

try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
  camera.position.set(0, 0, 9)
  const ribbonPaths = [
    [new THREE.Vector3(-3.5, -1.45, 0), new THREE.Vector3(-2.7, 0.7, 0.4), new THREE.Vector3(-1.1, 1.4, -0.2), new THREE.Vector3(0.5, -0.9, 0.3), new THREE.Vector3(2.1, -1.25, -0.3), new THREE.Vector3(3.5, 0.9, 0.2)],
    [new THREE.Vector3(-3.4, 0.8, 0), new THREE.Vector3(-2.4, 1.6, -0.4), new THREE.Vector3(-0.4, 0.6, 0.3), new THREE.Vector3(1.2, -1.6, -0.2), new THREE.Vector3(3.4, -0.7, 0.4)],
    [new THREE.Vector3(-3.2, -0.4, 0), new THREE.Vector3(-2.1, -1.5, 0.3), new THREE.Vector3(0, 1.4, -0.4), new THREE.Vector3(2.1, 1.3, 0.3), new THREE.Vector3(3.3, -0.4, 0)],
  ]
  ribbonMeshes = ribbonPaths.map((points, index) => {
    const path = new THREE.CatmullRomCurve3(points)
    const material = new THREE.MeshStandardMaterial({ color: '#4da2ff', roughness: 0.56, metalness: 0.06, transparent: true, opacity: 0 })
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(path, 150, [0.24, 0.17, 0.12][index], 18, false), material)
    mesh.visible = false
    scene.add(mesh)
    return mesh
  })
  scene.add(new THREE.HemisphereLight('#ffffff', '#dceeff', 2.1))
  const keyLight = new THREE.DirectionalLight('#ffffff', 2.4)
  keyLight.position.set(-3, 5, 8)
  scene.add(keyLight)

  coinRenderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#coin-scene'), antialias: true, alpha: true })
  coinRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  coinRenderer.outputColorSpace = THREE.SRGBColorSpace
  coinRenderer.setClearColor(0x000000, 0)
  coinScene = new THREE.Scene()
  coinCamera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
  coinCamera.position.set(0, 0, 9)
  const coinFaceGeometry = new THREE.CylinderGeometry(0.14, 0.14, 0.045, 64)
  const coinRimGeometry = new THREE.TorusGeometry(0.14, 0.015, 10, 64)
  const coinInsetGeometry = new THREE.TorusGeometry(0.09, 0.007, 8, 48)
  const coinCenterGeometry = new THREE.CircleGeometry(0.035, 32)
  const coinColors = ['#ffd731', '#fb4903', '#55db9c']
  coinGroups = coinColors.map((color, index) => {
    const group = new THREE.Group()
    const coinMaterial = new THREE.MeshStandardMaterial({ color, roughness: 0.36, metalness: 0.2 })
    const coinEdgeMaterial = new THREE.MeshStandardMaterial({ color: '#000000', roughness: 0.45, metalness: 0.1 })
    const coinFace = new THREE.Mesh(coinFaceGeometry, coinMaterial)
    coinFace.rotation.x = Math.PI / 2
    group.add(coinFace)
    const coinRim = new THREE.Mesh(coinRimGeometry, coinEdgeMaterial)
    coinRim.position.z = 0.033
    group.add(coinRim)
    const coinInset = new THREE.Mesh(coinInsetGeometry, coinEdgeMaterial)
    coinInset.position.z = 0.038
    group.add(coinInset)
    const coinCenter = new THREE.Mesh(coinCenterGeometry, coinMaterial)
    coinCenter.position.z = 0.039
    group.add(coinCenter)
    group.scale.setScalar([0.9, 0.75, 0.82][index])
    group.visible = false
    coinScene.add(group)
    return group
  })
  coinScene.add(new THREE.HemisphereLight('#ffffff', '#c58b00', 2.5))
  const coinLight = new THREE.DirectionalLight('#ffffff', 3)
  coinLight.position.set(-2, 3, 6)
  coinScene.add(coinLight)

  resizeScene = () => {
    const width = window.innerWidth
    const height = window.innerHeight
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    coinCamera.aspect = width / height
    coinCamera.updateProjectionMatrix()
    const horizontalFit = Math.min(1, camera.aspect / 1.15)
    ribbonMeshes.forEach((mesh) => { mesh.scale.x = horizontalFit })
    renderer.setSize(width, height)
    renderer.render(scene, camera)
    coinRenderer.setSize(width, height)
    coinRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    coinRenderer.render(coinScene, coinCamera)
  }
  window.addEventListener('resize', resizeScene)
  resizeScene()
} catch (error) {
  canvas.hidden = true
  document.querySelector('#coin-scene').hidden = true
  coinMotionToggle.hidden = true
  console.warn('3D scene is unavailable; the slides remain usable.', error)
}

const animateRibbons = (slideIndex, direction) => {
  if (!renderer || ribbonMeshes.length === 0) return
  const preset = ribbonPresets[slideIndex] ?? ribbonPresets[0]
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const targets = ribbonMeshes.map((mesh, index) => {
    const next = preset[index]
    mesh.visible = Boolean(next)
    const target = next ?? { color: mesh.material.color.getStyle(), x: mesh.position.x, y: mesh.position.y, angle: mesh.rotation.z, scale: 0.01 }
    const from = {
      color: mesh.material.color.clone(),
      x: mesh.position.x,
      y: mesh.position.y,
      angle: mesh.rotation.z,
      scale: mesh.scale.y || 0.01,
      opacity: mesh.material.opacity,
    }
    if (next && from.opacity === 0) {
      from.x = next.x + direction * 1.1
      from.y = next.y - direction * 0.55
      from.scale = next.scale * 0.6
      from.opacity = 0
      mesh.position.set(from.x, from.y, 0)
      mesh.scale.y = from.scale
      mesh.material.color.set(next.color)
    }
    return { mesh, next, target, from }
  })
  if (reducedMotion) {
    targets.forEach(({ mesh, next, target }) => {
      mesh.visible = Boolean(next)
      if (!next) { mesh.material.opacity = 0; return }
      mesh.position.set(target.x, target.y, 0)
      mesh.rotation.set(0, 0, target.angle)
      mesh.scale.y = target.scale
      mesh.material.color.set(target.color)
      mesh.material.opacity = 0.74
    })
    resizeScene()
    return
  }
  const startedAt = performance.now()
  const duration = 980
  const tick = (now) => {
    const progress = Math.min((now - startedAt) / duration, 1)
    const eased = 1 - (1 - progress) ** 4
    targets.forEach(({ mesh, next, target, from }, index) => {
      const stagger = index * 0.1
      const localProgress = Math.max(0, Math.min((progress - stagger) / (1 - stagger), 1))
      const localEased = 1 - (1 - localProgress) ** 3
      if (!next) {
        mesh.material.opacity = Math.max(0, from.opacity * (1 - eased))
        mesh.scale.y = from.scale * (1 - eased) + 0.01
        return
      }
      mesh.position.x = from.x + (target.x - from.x) * localEased
      mesh.position.y = from.y + (target.y - from.y) * localEased
      mesh.rotation.y = direction * Math.sin(localEased * Math.PI) * 0.4
      mesh.rotation.z = from.angle + (target.angle - from.angle) * localEased
      mesh.scale.y = from.scale + (target.scale - from.scale) * localEased
      mesh.material.color.lerpColors(from.color, new THREE.Color(target.color), localEased)
      mesh.material.opacity = from.opacity + (0.74 - from.opacity) * localEased
    })
    renderer.render(scene, camera)
    if (progress < 1) transitionFrame = requestAnimationFrame(tick)
    else {
      targets.forEach(({ mesh, next, target }) => {
        mesh.visible = Boolean(next)
        mesh.rotation.set(0, 0, next ? target.angle : 0)
        if (next) {
          mesh.position.set(target.x, target.y, 0)
          mesh.scale.y = target.scale
          mesh.material.color.set(target.color)
          mesh.material.opacity = 0.74
        } else mesh.material.opacity = 0
      })
      resizeScene()
    }
  }
  transitionFrame = requestAnimationFrame(tick)
}

animateRibbons(0, 1)

const coinRoutes = [
  [[-0.83, 1.22], [-0.78, 0.86], [-0.72, 0.42], [-0.68, -0.05], [-0.75, -0.48], [-0.82, -0.88], [-0.86, -1.22]],
  [[0.86, 1.22], [0.93, 0.82], [0.88, 0.38], [0.82, -0.08], [0.89, -0.5], [0.94, -0.9], [0.88, -1.22]],
  [[-1.2, 0.85], [-0.97, 0.7], [-0.78, 0.35], [-0.68, -0.05], [-0.76, -0.46], [-0.98, -0.83], [-1.2, -1.22]],
]
const coinCycle = [
  { delay: 0, duration: 10400, rest: 6900 },
  { delay: 4200, duration: 11200, rest: 5700 },
  { delay: 8200, duration: 9800, rest: 8200 },
]

const renderCoin = () => {
  if (coinRenderer && coinScene && coinCamera) coinRenderer.render(coinScene, coinCamera)
}

const coinWorldPath = (index) => {
  const halfHeight = coinCamera.position.z * Math.tan(THREE.MathUtils.degToRad(coinCamera.fov / 2))
  const halfWidth = halfHeight * coinCamera.aspect
  return new THREE.CatmullRomCurve3(
    coinRoutes[index].map(([x, y]) => new THREE.Vector3(x * halfWidth, y * halfHeight, 0)),
    false,
    'centripetal',
  )
}

const tickCoinFlights = (now) => {
  coinFrame = null
  let hasActiveFlight = false
  coinFlights.forEach((flight, index) => {
    if (!flight.active) return
    const coin = coinGroups[index]
    const progress = Math.min((now - flight.startedAt) / flight.duration, 1)
    const eased = progress * progress * (3 - 2 * progress)
    flight.path.getPointAt(eased, coin.position)
    coin.rotation.set(Math.sin(progress * Math.PI) * 0.18, Math.sin(progress * Math.PI * 2) * 0.65, Math.sin(progress * Math.PI * 2) * 0.08)
    if (progress >= 1) {
      flight.active = false
      coin.visible = false
      coin.rotation.set(0, 0, 0)
      coinTimers[index] = window.setTimeout(() => startCoinFlight(index), coinCycle[index].rest)
    } else hasActiveFlight = true
  })
  renderCoin()
  if (hasActiveFlight) coinFrame = requestAnimationFrame(tickCoinFlights)
}

const startCoinFlight = (index) => {
  if (coinPaused || coinReducedMotion || !coinGroups[index]) return
  const coin = coinGroups[index]
  const path = coinWorldPath(index)
  path.getPointAt(0, coin.position)
  coin.visible = true
  const flight = coinFlights[index]
  flight.path = path
  flight.duration = coinCycle[index].duration
  flight.startedAt = performance.now()
  flight.active = true
  renderCoin()
  if (!coinFrame) coinFrame = requestAnimationFrame(tickCoinFlights)
}

const startCoinCycles = () => {
  if (coinPaused || coinReducedMotion || !coinGroups.length) return
  coinGroups.forEach((coin, index) => {
    coin.visible = false
    coinFlights[index] = { active: false, path: null, startedAt: 0, duration: coinCycle[index].duration }
    coinTimers[index] = window.setTimeout(() => startCoinFlight(index), coinCycle[index].delay)
  })
  renderCoin()
}

const clearCoinTimers = () => coinTimers.forEach((timer) => window.clearTimeout(timer))

const setCoinPaused = (paused) => {
  coinPaused = paused
  coinMotionToggle.setAttribute('aria-pressed', String(paused))
  coinMotionToggle.setAttribute('aria-label', 'Animasi koin')
  coinMotionToggle.textContent = paused ? 'Lanjutkan koin' : 'Jeda gerak'
  if (paused) {
    cancelAnimationFrame(coinFrame)
    coinFrame = null
    clearCoinTimers()
  } else startCoinCycles()
}

coinReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (coinReducedMotion) {
  coinGroups.forEach((coin) => { coin.visible = false })
  renderCoin()
  coinMotionToggle.disabled = true
  coinMotionToggle.textContent = 'Gerak dinonaktifkan'
  coinMotionToggle.setAttribute('aria-label', 'Animasi koin dinonaktifkan oleh preferensi gerak')
} else startCoinCycles()
coinMotionToggle.addEventListener('click', () => setCoinPaused(!coinPaused))
window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (event) => {
  coinReducedMotion = event.matches
  if (coinReducedMotion) {
    cancelAnimationFrame(coinFrame)
    clearCoinTimers()
    cancelAnimationFrame(coinFrame)
    coinFrame = null
    coinGroups.forEach((coin) => { coin.visible = false })
    renderCoin()
    coinMotionToggle.disabled = true
    coinMotionToggle.textContent = 'Gerak dinonaktifkan'
    coinMotionToggle.setAttribute('aria-label', 'Animasi koin dinonaktifkan oleh preferensi gerak')
  } else {
    coinMotionToggle.disabled = false
    setCoinPaused(false)
  }
})

let touchStartX = 0
window.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].screenX }, { passive: true })
window.addEventListener('touchend', (event) => {
  const delta = event.changedTouches[0].screenX - touchStartX
  if (Math.abs(delta) > 70) goToSlide(currentSlide + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1)
}, { passive: true })
