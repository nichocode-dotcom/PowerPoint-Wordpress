import * as THREE from 'three'
import './style.css'

const canvas = document.querySelector('#scene')
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
})
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.outputColorSpace = THREE.SRGBColorSpace

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  35,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
)
camera.position.set(0, 0, 8)

const ribbonPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-5, -0.5, -1),
  new THREE.Vector3(-3.2, 1.1, -0.5),
  new THREE.Vector3(-1.2, 0.5, 0),
  new THREE.Vector3(0.2, -1.2, 0.5),
  new THREE.Vector3(2.3, -0.1, 0),
  new THREE.Vector3(4.5, 1.2, -0.5),
])
const ribbonGeometry = new THREE.TubeGeometry(ribbonPath, 160, 0.22, 20, false)
const ribbonMaterial = new THREE.MeshStandardMaterial({
  color: '#4da2ff',
  roughness: 0.72,
  metalness: 0,
})
const ribbon = new THREE.Mesh(ribbonGeometry, ribbonMaterial)
scene.add(ribbon)

scene.add(new THREE.HemisphereLight('#ffffff', '#dceeff', 2.2))
const keyLight = new THREE.DirectionalLight('#ffffff', 2.6)
keyLight.position.set(-3, 4, 6)
scene.add(keyLight)

const resize = () => {
  const width = window.innerWidth
  const height = window.innerHeight
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
}

window.addEventListener('resize', resize)

const render = () => {
  renderer.render(scene, camera)
  requestAnimationFrame(render)
}

render()
