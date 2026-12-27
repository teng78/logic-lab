/*
 * Board, ALU symbols, control lights, register and memory arrays adapted from
 * CPUSimulator.createMotherboard, createALU, addALUDetails, addControlSignals,
 * createRegisters and createMemory by zym (MIT). See public/cpu-licenses.txt.
 * https://github.com/zym9863/CPU-Internal-Roaming-and-Instruction-Execution-Visual-Simulator/tree/08c747ac57869080103c632f54a962fa0c2764c7
 * RV32 wiring, component roles, interactive overlays and state are Logic Lab's.
 */
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { allNets, placement, units, type Net, type Unit } from './model'
import { points, signalColor } from './wiring'

export function buildBoard(
  canvas: HTMLCanvasElement,
  labels: Map<Unit, HTMLElement>,
  onPick: (u: Unit) => void,
) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) return null
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new THREE.Scene(),
    camera = new THREE.OrthographicCamera(-10, 10, 7, -7, 0.1, 150)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.enableZoom = false
  controls.minPolarAngle = 0.05
  controls.maxPolarAngle = 1.08
  controls.rotateSpeed = 0.66
  controls.target.set(0, 0, 0)
  const light = new THREE.DirectionalLight(0xeef7ff, 2.15)
  light.position.set(-6, 12, 6)
  const fill = new THREE.DirectionalLight(0xbfb5ff, 1.5)
  fill.position.set(8, 4, -8)
  scene.add(new THREE.HemisphereLight(0xf3f4ff, 0x8a75ee, 1.42), light, fill)
  const solids = new Map<string, THREE.BoxGeometry>()
  const materials = new Map<string, THREE.MeshPhongMaterial>()
  const box = (
    group: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    color: string | THREE.Material,
  ) => {
    const key = [w, h, d].join(',')
    if (!solids.has(key)) solids.set(key, new THREE.BoxGeometry(w, h, d))
    if (typeof color === 'string' && !materials.has(color))
      materials.set(color, new THREE.MeshPhongMaterial({ color, shininess: 20 }))
    const mesh = new THREE.Mesh(solids.get(key), typeof color === 'string' ? materials.get(color)! : color)
    mesh.position.set(x, y, z)
    group.add(mesh)
    return mesh
  }
  const board = box(scene, 16, 0.5, 12, 0, -0.4, 0, '#2d3748')
  board.receiveShadow = true
  box(scene, 16.02, 0.06, 12.02, 0, -0.25, 0, '#86b1eb')
  box(scene, 15.9, 0.05, 11.9, 0, -0.13, 0, '#202a51')
  // edge connector pads and through vias
  for (let i = 0; i < 28; i++) {
    box(scene, 0.3, 0.035, 0.23, (i - 13.5) * 0.51, -0.08, 5.84, '#dba564')
  }
  for (const x of [-7.62, 7.62])
    for (const z of [-5.59, 5.59]) {
      for (const [r, y, color] of [
        [0.22, -0.07, 0xc4d5de],
        [0.13, -0.04, 0x1a1c31],
      ]) {
        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r, 0.04, 20),
          new THREE.MeshPhongMaterial({ color }),
        )
        ring.position.set(x, y, z)
        scene.add(ring)
      }
    }
  const chips = new Map<
    Unit,
    { body: THREE.MeshPhongMaterial; edge: THREE.MeshBasicMaterial; lights: THREE.MeshBasicMaterial[] }
  >()
  const clickables: THREE.Mesh[] = []
  function addALUDetails(alu: THREE.Object3D) {
    const face = document.createElement('canvas')
    face.width = 384
    face.height = 80
    const ctx = face.getContext('2d')!
    ctx.font = 'bold 64px Arial'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#ffffff'
    ;['+', '−', '&', '|'].forEach((symbol, i) => ctx.fillText(symbol, 48 + 96 * i, 62))
    const tex = new THREE.CanvasTexture(face)
    tex.colorSpace = THREE.SRGBColorSpace
    const symbols = new THREE.Mesh(
      new THREE.PlaneGeometry(2.27, 0.45),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
    )
    symbols.position.set(0, 0.63, 0.985)
    alu.add(symbols)
  }
  for (const u of units) {
    const [x, z] = placement[u],
      group = new THREE.Group()
    group.position.set(x, 0, z)
    scene.add(group)
    const body = new THREE.MeshPhongMaterial({ color: 0x475099, shininess: 24 })
    const edge = new THREE.MeshBasicMaterial({ color: 0x8e99ff })
    const lights: THREE.MeshBasicMaterial[] = []
    chips.set(u, { body, edge, lights })
    box(group, 3.08, 0.15, 2.18, 0, 0.02, 0, '#12172c')
    box(group, 3.04, 0.05, 2.1, 0, 0.16, 0, edge)
    const chip = box(group, 2.92, 0.82, 1.96, 0, 0.59, 0, body)
    chip.castShadow = true
    chip.userData.id = u
    clickables.push(chip)
    box(group, 2.77, 0.045, 1.82, 0, 1.019, 0, edge)
    box(group, 2.68, 0.06, 1.73, 0, 1.039, 0, '#202844')
    for (const side of [-1, 1])
      for (let pin = 0; pin < 9; pin++) {
        box(group, 0.14, 0.095, 0.34, (pin - 4) * 0.31, 0.018, side * 1.16, '#adaed0')
      }
    if (u === 'alu') addALUDetails(group)
    if (u === 'cu') {
      for (let i = 0; i < 8; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: 0x687093 })
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), mat)
        lamp.position.set(-1.12 + i * 0.32, 0.57, 0.991)
        group.add(lamp)
        lights.push(mat)
      }
    }
    if (['im', 'dm', 'rf'].includes(u)) {
      for (let i = 0; i < 6; i++) {
        box(group, 0.36, 0.4, 0.09, (i - 2.5) * 0.43, 0.59, 0.987, '#32375a')
        box(group, 0.29, 0.056, 0.1, (i - 2.5) * 0.43, 0.62, 0.99, edge)
      }
    }
  }
  const connections = allNets.map((net) => {
    const line = new THREE.MeshBasicMaterial({ color: '#4d619d' })
    const path = new THREE.CurvePath<THREE.Vector3>()
    const coords = points(net).map(([x, z]) => new THREE.Vector3(x, 0.047, z))
    for (let k = 1; k < coords.length; k++) {
      const a = coords[k - 1],
        b = coords[k]
      path.add(new THREE.LineCurve3(a, b))
      box(
        scene,
        Math.abs(b.x - a.x) + 0.078,
        0.052,
        Math.abs(b.z - a.z) + 0.078,
        (a.x + b.x) / 2,
        0.047,
        (a.z + b.z) / 2,
        line,
      )
    }
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.126, 12, 10),
      new THREE.MeshBasicMaterial({ color: '#ffffff' }),
    )
    dot.visible = false
    scene.add(dot)
    const end = coords.at(-1)!,
      prev = coords.at(-2)!,
      dir = end.clone().sub(prev).normalize()
    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.47, 4),
      new THREE.MeshBasicMaterial({ color: signalColor(net) }),
    )
    arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
    arrow.position.copy(end).addScaledVector(dir, dir.x !== 0 ? -1.85 : -1.63)
    arrow.position.y = 0.14
    arrow.visible = false
    scene.add(arrow)
    return { net, line, path, dot, arrow }
  })
  let width = 0,
    height = 0,
    raf = 0,
    disposed = false,
    visible = true
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const labelsPos = new THREE.Vector3()
  function draw() {
    if (disposed || !visible || !width || canvas.hidden) return
    renderer.render(scene, camera)
    for (const [id, label] of labels) {
      const [x, z] = placement[id]
      labelsPos.set(x, 1.18, z).project(camera)
      label.style.left = (labelsPos.x + 1) * width * 0.5 + 'px'
      label.style.top = (1 - labelsPos.y) * height * 0.5 + 'px'
    }
  }
  let start = 0
  function animate(now: number) {
    raf = 0
    if (disposed || !visible || canvas.hidden || document.hidden) return
    let play = false
    for (const { path, dot, arrow } of connections) {
      dot.visible = arrow.visible && !motion.matches
      if (dot.visible) {
        dot.position.copy(path.getPoint((Math.max(0, now - start) / 2100) % 1))
        dot.position.y = 0.19
        play = true
      }
    }
    draw()
    if (play) raf = requestAnimationFrame(animate)
  }
  function resume() {
    if (!raf && !disposed) raf = requestAnimationFrame(animate)
  }
  function update(active: Unit[], focus: Unit, wires: Net[]) {
    for (const [key, { body, edge, lights }] of chips) {
      body.color.set(key === focus ? '#835ae9' : active.includes(key) ? '#137c7b' : '#455389')
      edge.color.set(key === focus ? '#e9d9ff' : active.includes(key) ? '#56ffd6' : '#7f8bbb')
      lights.forEach((mat, i) =>
        mat.color.set(
          wires.some((w) => w === 'mode' || w === 'branch' || w === 'wr' || w === 'decode') && i % 3 !== 1
            ? '#ffce79'
            : '#aba1d7',
        ),
      )
    }
    for (const { net, line, arrow } of connections) {
      const on = wires.includes(net)
      arrow.visible = on
      line.color.set(on ? signalColor(net) : '#4d619d')
    }
    // Draw the selected paths before the first visible frame, including a
    // switch back from the planar view. Keep a single animation loop.
    cancelAnimationFrame(raf)
    start = performance.now()
    animate(start)
  }
  function reset() {
    camera.position.set(-4, 17.5, 13.6)
    camera.zoom = 1
    controls.target.set(0, 0, 0)
    camera.updateProjectionMatrix()
    controls.update()
    draw()
  }
  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    const w = Math.max(9.65, (6.85 * width) / height),
      h = (w * height) / width
    camera.left = -w
    camera.right = w
    camera.top = h
    camera.bottom = -h
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    draw()
  }
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  const view = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) resume()
  })
  view.observe(canvas)
  const pointer = new THREE.Vector2()
  const ray = new THREE.Raycaster()
  function down(e: PointerEvent) {
    pointer.set(e.clientX, e.clientY)
  }
  function up(e: PointerEvent) {
    if (Math.hypot(pointer.x - e.clientX, pointer.y - e.clientY) > 5) return
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new THREE.Vector2(
        (2 * (e.clientX - rect.left)) / rect.width - 1,
        1 - (2 * (e.clientY - rect.top)) / rect.height,
      ),
      camera,
    )
    const mesh = ray.intersectObjects(clickables, false)[0]
    if (mesh) onPick(mesh.object.userData.id)
  }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointerup', up)
  controls.addEventListener('change', draw)
  document.addEventListener('visibilitychange', resume)
  motion.addEventListener('change', resume)
  reset()
  resize()
  return {
    update,
    reset,
    zoom: (delta: number) => {
      camera.zoom = THREE.MathUtils.clamp(camera.zoom + delta, 0.69, 1.68)
      camera.updateProjectionMatrix()
      draw()
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      motion.removeEventListener('change', resume)
      document.removeEventListener('visibilitychange', resume)
      controls.removeEventListener('change', draw)
      controls.dispose()
      resizeObserver.disconnect()
      view.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointerup', up)
      const used = new Set<THREE.Material>(),
        geo = new Set<THREE.BufferGeometry>()
      scene.traverse((m) => {
        if (m instanceof THREE.Mesh) {
          geo.add(m.geometry)
          used.add(m.material)
        }
      })
      geo.forEach((g) => g.dispose())
      for (const m of used) {
        if (m instanceof THREE.MeshBasicMaterial) m.map?.dispose()
        m.dispose()
      }
      renderer.dispose()
    },
  }
}
