import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'

console.log('🚀 Starting Enhanced Art Gallery...')

// Scene
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x222233) // Dark blue background

// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

// Canvas
const canvas = document.querySelector('canvas.webgl')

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
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Texture Loader
const textureLoader = new THREE.TextureLoader()

// Enhanced Materials with PBR (Physically Based Rendering)
const materials = {
    wall: new THREE.MeshStandardMaterial({ 
        color: 0xffffff,
        roughness: 0.7,
        metalness: 0.1
    }),
    floor: new THREE.MeshStandardMaterial({ 
        color: 0x333333,
        roughness: 0.8,
        metalness: 0.05
    }),
    frame: new THREE.MeshStandardMaterial({ 
        color: 0x8B4513,
        roughness: 0.6,
        metalness: 0.3
    }),
    ceiling: new THREE.MeshStandardMaterial({
        color: 0x555555,
        roughness: 0.9,
        metalness: 0.1
    })
}

// Store paintings and floating objects
let paintings = []
let galleryTitle = null

// Create Enhanced Gallery Room
function createGalleryRoom() {
    const room = new THREE.Group()
    
    // Floor with pattern
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20, 20, 20),
        materials.floor
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    room.add(floor)
    
    // Ceiling
    const ceiling = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20),
        materials.ceiling
    )
    ceiling.rotation.x = Math.PI / 2
    ceiling.position.y = 10
    ceiling.receiveShadow = true
    room.add(ceiling)
    
    // Walls with enhanced geometry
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
    console.log('✅ Enhanced gallery room created')
    return room
}


// Create 3D Text Title
function createGalleryTitle() {
    const fontLoader = new FontLoader()
    
    fontLoader.load('/fonts/helvetiker_regular.typeface.json', (font) => {
        const textGeometry = new TextGeometry(
            '3D ART GALLERY',
            {
                font: font,
                size: 0.8,
                height: 0.2,
                curveSegments: 12,
                bevelEnabled: true,
                bevelThickness: 0.03,
                bevelSize: 0.02,
                bevelOffset: 0,
                bevelSegments: 5
            }
        )
        
        textGeometry.center()
        
        const textMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.5,
            roughness: 0.2
        })
        
        galleryTitle = new THREE.Mesh(textGeometry, textMaterial)
        galleryTitle.position.set(0, 15, 0) 
        galleryTitle.castShadow = true
        
        scene.add(galleryTitle)
        console.log('✅ 3D Gallery title created')
    })
}

// Create Star Particles OUTSIDE the gallery
function createStarParticles() {
    const starCount = 500
    const positions = new Float32Array(starCount * 3)
    
    // Create stars in a large sphere around the gallery (outside walls)
    for (let i = 0; i < starCount * 3; i += 3) {
        // Create positions outside gallery walls (beyond 10 units in any direction)
        const radius = 15 + Math.random() * 20 // 15-35 units from center
        const theta = Math.random() * Math.PI * 2
        const phi = Math.random() * Math.PI
        
        positions[i] = radius * Math.sin(phi) * Math.cos(theta)     // x
        positions[i + 1] = radius * Math.cos(phi)                  // y
        positions[i + 2] = radius * Math.sin(phi) * Math.sin(theta) // z
    }
    
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    
    const material = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.1,
        sizeAttenuation: true
    })
    
    const stars = new THREE.Points(geometry, material)
    scene.add(stars)
    
    console.log(`✅ ${starCount} star particles created outside gallery`)
}

// Create Paintings with Enhanced Features
function createPaintings() {
    const paintingTextures = [
        '/textures/paintings/painting1.png',
        '/textures/paintings/painting2.jpg',
        '/textures/paintings/painting3.jpg',
        '/textures/paintings/painting4.jpg'
    ]
    
    const positions = [
        { x: -8, y: 5, z: -9.9, rot: 0, title: "Masterpiece #1" },
        { x: 0, y: 5, z: -9.9, rot: 0, title: "Digital Dreams" },
        { x: 8, y: 5, z: -9.9, rot: 0, title: "Abstract Vision" },
        { x: -9.9, y: 5, z: -5, rot: Math.PI / 2, title: "Modern Art" },
        { x: -9.9, y: 5, z: 5, rot: Math.PI / 2, title: "Color Symphony" },
        { x: 9.9, y: 5, z: -5, rot: -Math.PI / 2, title: "Future Tech" },
        { x: 9.9, y: 5, z: 5, rot: -Math.PI / 2, title: "Nature's Code" }
    ]
    
    // Clear existing paintings
    paintings = []
    
    positions.forEach((pos, index) => {
        // Enhanced frame with different sizes
        const frameWidth = 3 + Math.random() * 1
        const frameHeight = 2 + Math.random() * 0.5
        const frameDepth = 0.1
        
        const frameGeometry = new THREE.BoxGeometry(frameWidth, frameHeight, frameDepth)
        const frame = new THREE.Mesh(frameGeometry, materials.frame)
        frame.castShadow = true
        
        // Painting with enhanced material
        const paintingGeometry = new THREE.PlaneGeometry(frameWidth - 0.3, frameHeight - 0.3)
        const textureIndex = index % paintingTextures.length
        const paintingTexture = textureLoader.load(paintingTextures[textureIndex])
        
        const paintingMaterial = new THREE.MeshStandardMaterial({ 
            map: paintingTexture,
            roughness: 0.4,
            metalness: 0.2,
            emissive: 0x000000,
            emissiveIntensity: 0.1
        })
        
        const painting = new THREE.Mesh(paintingGeometry, paintingMaterial)
        painting.position.z = frameDepth / 2 + 0.01
        painting.castShadow = true
        
        const paintingGroup = new THREE.Group()
        paintingGroup.add(frame)
        paintingGroup.add(painting)
        paintingGroup.position.set(pos.x, pos.y, pos.z)
        paintingGroup.rotation.y = pos.rot
        
        // Add hover animation properties
        paintingGroup.userData = {
            originalPosition: { ...pos },
            textureIndex: textureIndex,
            title: pos.title,
            isHovered: false,
            hoverProgress: 0
        }
        
        scene.add(paintingGroup)
        paintings.push(paintingGroup)
    })
    
    console.log('✅ Enhanced paintings created with animations!')
}

// Enhanced Lighting Setup - BALANCED VERSION
function setupLighting() {
    // Brighter ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
    scene.add(ambientLight)
    
    // Main directional light - positioned to cover both sides evenly
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0)
    directionalLight.position.set(0, 12, 0) // Centered above
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    directionalLight.shadow.camera.near = 0.5
    directionalLight.shadow.camera.far = 50
    scene.add(directionalLight)
    
    // REMOVED: Additional directional light from the right side (was causing imbalance)
    
    // Spotlights for each painting - WHITE & BRIGHTER
    // Back wall spotlights
    const spotLight1 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight1.position.set(-8, 9, -8)
    spotLight1.target.position.set(-8, 5, -9.9)
    scene.add(spotLight1)
    scene.add(spotLight1.target)

    const spotLight2 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight2.position.set(0, 9, -8)
    spotLight2.target.position.set(0, 5, -9.9)
    scene.add(spotLight2)
    scene.add(spotLight2.target)

    const spotLight3 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight3.position.set(8, 9, -8)
    spotLight3.target.position.set(8, 5, -9.9)
    scene.add(spotLight3)
    scene.add(spotLight3.target)

    // Left wall spotlights
    const spotLight4 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight4.position.set(-8, 9, -5)
    spotLight4.target.position.set(-9.9, 5, -5)
    scene.add(spotLight4)
    scene.add(spotLight4.target)

    const spotLight5 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight5.position.set(-8, 9, 5)
    spotLight5.target.position.set(-9.9, 5, 5)
    scene.add(spotLight5)
    scene.add(spotLight5.target)

    // Right wall spotlights
    const spotLight6 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight6.position.set(8, 9, -5)
    spotLight6.target.position.set(9.9, 5, -5)
    scene.add(spotLight6)
    scene.add(spotLight6.target)

    const spotLight7 = new THREE.SpotLight(0xffffff, 8, 12, Math.PI / 6, 0.5, 1)
    spotLight7.position.set(8, 9, 5)
    spotLight7.target.position.set(9.9, 5, 5)
    scene.add(spotLight7)
    scene.add(spotLight7.target)
    
    // Balanced Point lights for atmosphere - ALL WHITE & SAME INTENSITY
    const pointLight1 = new THREE.PointLight(0xffffff, 5, 12) // Left side
    pointLight1.position.set(-5, 4, 0)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xffffff, 5, 12) // Right side
    pointLight2.position.set(5, 4, 0)
    scene.add(pointLight2)

    const pointLight4 = new THREE.PointLight(0xffffff, 5, 10) // Back wall
    pointLight4.position.set(0, 4, -5)
    scene.add(pointLight4)
}

// Add Room Lighting specifically for the gallery interior - BRIGHTER CENTER
function addRoomLighting() {
    // Main ceiling light - BRIGHTER & CENTERED
    const ceilingLight = new THREE.PointLight(0xffffff, 1.2, 30) // Increased intensity from 0.8 to 1.2, increased distance to 30
    ceilingLight.position.set(0, 9, 0)
    ceilingLight.castShadow = true
    scene.add(ceilingLight)

    // Center floor light for upward illumination
    const floorLight = new THREE.PointLight(0xffffff, 0.3, 15)
    floorLight.position.set(0, 1, 0)
    scene.add(floorLight)

    // Wall wash lights for even illumination - INCREASED INTENSITY
    const wallLight1 = new THREE.PointLight(0xffffff, 0.4, 12)
    wallLight1.position.set(0, 5, -8)
    scene.add(wallLight1)

    const wallLight2 = new THREE.PointLight(0xffffff, 0.4, 12)
    wallLight2.position.set(-8, 5, 0)
    scene.add(wallLight2)

    const wallLight3 = new THREE.PointLight(0xffffff, 0.4, 12)
    wallLight3.position.set(8, 5, 0)
    scene.add(wallLight3)

    console.log('✅ Bright center room lighting added for gallery interior')
}

// Hover animation for paintings
function animatePaintings() {
    paintings.forEach((painting) => {
        if (painting.userData.isHovered) {
            painting.userData.hoverProgress = Math.min(painting.userData.hoverProgress + 0.1, 1)
        } else {
            painting.userData.hoverProgress = Math.max(painting.userData.hoverProgress - 0.1, 0)
        }
        
        // Apply hover effect
        const hoverOffset = painting.userData.hoverProgress * 0.5
        painting.position.z = painting.userData.originalPosition.z + hoverOffset
        
        // Scale effect
        const scale = 1 + painting.userData.hoverProgress * 0.1
        painting.scale.set(scale, scale, scale)
    })
}

// Create the enhanced gallery
createGalleryRoom()
createGalleryTitle()
createStarParticles()
createPaintings()
setupLighting()
addRoomLighting()

// Enhanced Surprise Me Function
function surpriseMe() {
    console.log('🎲 Enhanced surprise me!')
    
    paintings.forEach((painting) => {
        const randomX = (Math.random() - 0.5) * 16
        const randomZ = (Math.random() - 0.5) * 16
        const randomY = 2 + Math.random() * 6
        
        const randomRotation = Math.random() * Math.PI * 2
        const randomScale = 0.7 + Math.random() * 0.8
        
        painting.position.set(randomX, randomY, randomZ)
        painting.rotation.y = randomRotation
        painting.scale.set(randomScale, randomScale, randomScale)
    })
    
}

// Enhanced Lighting Function with more presets
function changeLighting() {
    console.log('💡 Changing to enhanced lighting...')
    
    const lightingPresets = [
        // Museum lighting
        {
            ambient: { color: 0x333344, intensity: 0.3 },
            directional: { color: 0xffeedd, intensity: 1.0 },
            background: 0x1a1a2e
        },
        // Golden hour
        {
            ambient: { color: 0xffb142, intensity: 0.4 },
            directional: { color: 0xff9f1a, intensity: 0.8 },
            background: 0x2c2c54
        },
        // Cool blue
        {
            ambient: { color: 0x74b9ff, intensity: 0.3 },
            directional: { color: 0x0984e3, intensity: 0.7 },
            background: 0x2d3436
        },
        // Neon
        {
            ambient: { color: 0xfd79a8, intensity: 0.2 },
            directional: { color: 0xa29bfe, intensity: 0.9 },
            background: 0x000000
        },
        // Sunset
        {
            ambient: { color: 0xe17055, intensity: 0.5 },
            directional: { color: 0xfdcb6e, intensity: 0.8 },
            background: 0x6c5ce7
        }
    ]
    
    const randomPreset = lightingPresets[Math.floor(Math.random() * lightingPresets.length)]
    
    // Update all lights in scene
    scene.traverse((object) => {
        if (object.isLight) {
            if (object.isAmbientLight) {
                object.color.setHex(randomPreset.ambient.color)
                object.intensity = randomPreset.ambient.intensity
            } else if (object.isDirectionalLight) {
                object.color.setHex(randomPreset.directional.color)
                object.intensity = randomPreset.directional.intensity
            }
        }
    })
    
    scene.background.setHex(randomPreset.background)
}

// Reset to Original Layout
function resetLayout() {
    console.log('🔄 Resetting to original layout...')
    
    paintings.forEach((painting) => {
        const original = painting.userData.originalPosition
        painting.position.set(original.x, original.y, original.z)
        painting.rotation.y = original.rot
        painting.scale.set(1, 1, 1)
        painting.userData.isHovered = false
        painting.userData.hoverProgress = 0
    })
    
    
    // Reset lighting to default
    scene.background.setHex(0x222233)
}

// Event Listeners
document.getElementById('surpriseBtn').addEventListener('click', surpriseMe)
document.getElementById('lightingBtn').addEventListener('click', changeLighting)
document.getElementById('resetBtn')?.addEventListener('click', resetLayout)

// Mouse interaction for paintings
const raycaster = new THREE.Raycaster()
const mouse = new THREE.Vector2()

function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
}

window.addEventListener('mousemove', onMouseMove)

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

// Animation loop
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()
    
    // Update controls
    controls.update()
    
    // Update animations
    animatePaintings()
    
    // Rotate gallery title slowly
    if (galleryTitle) {
    galleryTitle.rotation.y = elapsedTime * 0.01 // Slower rotation
}
    
    // Handle painting hover effects
    raycaster.setFromCamera(mouse, camera)
    const intersects = raycaster.intersectObjects(paintings)
    
    // Reset all paintings hover state
    paintings.forEach(painting => {
        painting.userData.isHovered = false
    })
    
    // Set hover state for intersected paintings
    if (intersects.length > 0) {
        intersects[0].object.parent.userData.isHovered = true
    }
    
    // Render
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()

console.log('🎨 Enhanced Art Gallery is ready!')
console.log('   - Improved lighting with spotlights and ambient effects')
console.log('   - 3D text title using TextGeometry')
console.log('   - Interactive paintings with hover effects')
console.log('   - Enhanced materials with PBR principles')
console.log('   - Mouse interaction for painting selection')