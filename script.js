import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

console.log('🚀 Starting Art Gallery...')

// Scene
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x87CEEB) // Sky blue background

// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

// Canvas
const canvas = document.querySelector('canvas.webgl')
console.log('Canvas:', canvas)

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0, 3, 8)
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Texture Loader
const textureLoader = new THREE.TextureLoader()

// ✅ CHANGED: Use Standard Materials that react to lighting
const materials = {
    wall: new THREE.MeshStandardMaterial({ 
        color: 0xcccccc,
        roughness: 0.8,
        metalness: 0.2
    }),
    floor: new THREE.MeshStandardMaterial({ 
        color: 0x666666,
        roughness: 0.9,
        metalness: 0.1
    }),
    frame: new THREE.MeshStandardMaterial({ 
        color: 0x8B4513, // Brown
        roughness: 0.7,
        metalness: 0.3
    })
}

// Store paintings for later manipulation
let paintings = []

// Create Gallery Room
function createGalleryRoom() {
    const room = new THREE.Group()
    
    // Floor
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20),
        materials.floor
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true // ✅ Enable shadow receiving
    room.add(floor)
    
    // Walls
    const wallGeometry = new THREE.PlaneGeometry(20, 10)
    
    // Back wall
    const backWall = new THREE.Mesh(wallGeometry, materials.wall)
    backWall.position.z = -10
    backWall.position.y = 5
    backWall.receiveShadow = true
    room.add(backWall)
    
    // Left wall
    const leftWall = new THREE.Mesh(wallGeometry, materials.wall)
    leftWall.rotation.y = Math.PI / 2
    leftWall.position.x = -10
    leftWall.position.y = 5
    leftWall.receiveShadow = true
    room.add(leftWall)
    
    // Right wall
    const rightWall = new THREE.Mesh(wallGeometry, materials.wall)
    rightWall.rotation.y = -Math.PI / 2
    rightWall.position.x = 10
    rightWall.position.y = 5
    rightWall.receiveShadow = true
    room.add(rightWall)
    
    scene.add(room)
    console.log('✅ Gallery room created')
    return room
}

// Create Paintings with ACTUAL IMAGES
function createPaintings() {
    const paintingTextures = [
        '/textures/paintings/painting1.png',
        '/textures/paintings/painting2.jpg', 
        '/textures/paintings/painting3.jpg',
        '/textures/paintings/painting4.jpg'
    ]
    
    const positions = [
        { x: -8, y: 5, z: -9.9, rot: 0 },      // Back wall left
        { x: 0, y: 5, z: -9.9, rot: 0 },       // Back wall center
        { x: 8, y: 5, z: -9.9, rot: 0 },       // Back wall right
        { x: -9.9, y: 5, z: -5, rot: Math.PI / 2 },  // Left wall
        { x: -9.9, y: 5, z: 5, rot: Math.PI / 2 },   // Left wall
        { x: 9.9, y: 5, z: -5, rot: -Math.PI / 2 },  // Right wall
        { x: 9.9, y: 5, z: 5, rot: -Math.PI / 2 }    // Right wall
    ]
    
    // Clear existing paintings
    paintings = []
    
    positions.forEach((pos, index) => {
        // Frame
        const frameGeometry = new THREE.BoxGeometry(3, 2, 0.2)
        const frame = new THREE.Mesh(frameGeometry, materials.frame)
        frame.castShadow = true // ✅ Enable shadow casting
        
        // Painting (using ACTUAL IMAGE TEXTURES)
        const paintingGeometry = new THREE.PlaneGeometry(2.7, 1.7)
        
        // Load the texture for this painting
        const textureIndex = index % paintingTextures.length
        const paintingTexture = textureLoader.load(paintingTextures[textureIndex])
        
        // ✅ CHANGED: Use Standard Material for paintings too
        const paintingMaterial = new THREE.MeshStandardMaterial({ 
            map: paintingTexture,
            roughness: 0.6,
            metalness: 0.1
        })
        const painting = new THREE.Mesh(paintingGeometry, paintingMaterial)
        painting.position.z = 0.11 // In front of frame
        painting.castShadow = true // ✅ Enable shadow casting
        
        const paintingGroup = new THREE.Group()
        paintingGroup.add(frame)
        paintingGroup.add(painting)
        paintingGroup.position.set(pos.x, pos.y, pos.z)
        paintingGroup.rotation.y = pos.rot
        
        // Store reference to this painting group
        paintingGroup.userData = {
            originalPosition: { ...pos },
            textureIndex: textureIndex
        }
        
        scene.add(paintingGroup)
        paintings.push(paintingGroup)
        console.log(`✅ Painting ${index + 1} created with ${paintingTextures[textureIndex]}`)
    })
    console.log('✅ All paintings created with actual images!')
}

// ✅ IMPROVED: Better lighting setup
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
directionalLight.position.set(5, 10, 5)
directionalLight.castShadow = true // ✅ Enable shadow casting
directionalLight.shadow.mapSize.width = 1024
directionalLight.shadow.mapSize.height = 1024
scene.add(directionalLight)

// Add a second light for better illumination
const pointLight = new THREE.PointLight(0xffffff, 0.5, 100)
pointLight.position.set(0, 8, 0)
pointLight.castShadow = true
scene.add(pointLight)

// Enable shadow mapping in the renderer
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

// Create the gallery
createGalleryRoom()
createPaintings()

// Surprise Me Function - Randomize painting positions and scales
function surpriseMe() {
    console.log('🎲 Surprise me! Randomizing paintings...')
    
    paintings.forEach((painting) => {
        // Random position within the gallery
        const randomX = (Math.random() - 0.5) * 16 // -8 to 8
        const randomZ = (Math.random() - 0.5) * 16 // -8 to 8
        const randomY = 3 + Math.random() * 4 // 3 to 7
        
        // Random rotation
        const randomRotation = Math.random() * Math.PI * 2
        
        // Random scale
        const randomScale = 0.5 + Math.random() * 1.0 // 0.5 to 1.5
        
        // Apply transformations
        painting.position.set(randomX, randomY, randomZ)
        painting.rotation.y = randomRotation
        painting.scale.set(randomScale, randomScale, randomScale)
        
        console.log(`Moved painting to: x:${randomX.toFixed(1)}, y:${randomY.toFixed(1)}, z:${randomZ.toFixed(1)}`)
    })
}

// ✅ FIXED: Change Lighting Function - Now it will actually work!
function changeLighting() {
    console.log('💡 Changing lighting...')
    
    // Different lighting presets
    const lightingPresets = [
        // Warm gallery lighting
        {
            ambientColor: 0xffeedd,
            ambientIntensity: 0.5,
            directionalColor: 0xffaa66,
            directionalIntensity: 0.8,
            pointColor: 0xffdd99,
            pointIntensity: 0.4,
            background: 0x334455
        },
        // Cool blue lighting
        {
            ambientColor: 0xddddff,
            ambientIntensity: 0.4,
            directionalColor: 0x6688ff,
            directionalIntensity: 0.7,
            pointColor: 0x88aaff,
            pointIntensity: 0.3,
            background: 0x223344
        },
        // Bright white lighting
        {
            ambientColor: 0xffffff,
            ambientIntensity: 0.7,
            directionalColor: 0xffffff,
            directionalIntensity: 1.0,
            pointColor: 0xffffff,
            pointIntensity: 0.5,
            background: 0x87CEEB
        },
        // Dramatic spotlight
        {
            ambientColor: 0x333333,
            ambientIntensity: 0.2,
            directionalColor: 0xffffff,
            directionalIntensity: 1.2,
            pointColor: 0xff6600,
            pointIntensity: 0.6,
            background: 0x111122
        },
        // Green tinted
        {
            ambientColor: 0xccffcc,
            ambientIntensity: 0.3,
            directionalColor: 0x88ff88,
            directionalIntensity: 0.6,
            pointColor: 0xaaffaa,
            pointIntensity: 0.4,
            background: 0x335533
        }
    ]
    
    // Pick a random preset
    const randomPreset = lightingPresets[Math.floor(Math.random() * lightingPresets.length)]
    
    // Apply the lighting preset
    ambientLight.color.setHex(randomPreset.ambientColor)
    ambientLight.intensity = randomPreset.ambientIntensity
    
    directionalLight.color.setHex(randomPreset.directionalColor)
    directionalLight.intensity = randomPreset.directionalIntensity
    
    pointLight.color.setHex(randomPreset.pointColor)
    pointLight.intensity = randomPreset.pointIntensity
    
    scene.background.setHex(randomPreset.background)
    
    console.log(`Applied lighting preset:`, randomPreset)
}

// Reset to Original Layout
function resetLayout() {
    console.log('🔄 Resetting to original layout...')
    
    paintings.forEach((painting) => {
        const original = painting.userData.originalPosition
        painting.position.set(original.x, original.y, original.z)
        painting.rotation.y = original.rot
        painting.scale.set(1, 1, 1)
    })
    
    // Also reset lighting to default
    ambientLight.color.setHex(0xffffff)
    ambientLight.intensity = 0.6
    
    directionalLight.color.setHex(0xffffff)
    directionalLight.intensity = 0.8
    
    pointLight.color.setHex(0xffffff)
    pointLight.intensity = 0.5
    
    scene.background.setHex(0x87CEEB)
}

// Window resize
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// Fullscreen on double click
window.addEventListener('dblclick', () => {
    const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement

    if (!fullscreenElement) {
        if (canvas.requestFullscreen) {
            canvas.requestFullscreen()
        } else if (canvas.webkitRequestFullscreen) {
            canvas.webkitRequestFullscreen()
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen()
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen()
        }
    }
})

// Event Listeners
document.getElementById('surpriseBtn').addEventListener('click', surpriseMe)
document.getElementById('lightingBtn').addEventListener('click', changeLighting)
document.getElementById('resetBtn')?.addEventListener('click', resetLayout)

// Add reset button functionality (you can add this button to your HTML)
// For now, let's add a keyboard shortcut: press 'R' to reset
window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
        resetLayout()
    }
})

// Animation
const tick = () => {
    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()

console.log('🎨 Art Gallery is ready! You should see:')
console.log('   - Gray walls and floor')
console.log('   - ACTUAL IMAGES in brown frames') 
console.log('   - Use mouse to drag and look around')
console.log('   - Click "Surprise Me" to randomize painting positions')
console.log('   - Click "Change Lighting" to change light colors and mood')
console.log('   - Press "R" key to reset to original layout')