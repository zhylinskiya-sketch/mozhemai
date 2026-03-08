'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { 
  Video, 
  Image, 
  User, 
  Sparkles,
  Play,
  Send,
  ChevronDown
} from 'lucide-react'

// ============================================
// DATA
// ============================================
const capabilities = [
  {
    icon: Video,
    title: 'Генерация видео',
    description: 'Короткие и длинные форматы',
    color: '#E4FF1A'
  },
  {
    icon: Image,
    title: 'Создание изображений',
    description: 'Любой стиль, любой формат',
    color: '#39FF14'
  },
  {
    icon: User,
    title: 'Тренировка аватаров',
    description: 'Персонализированные AI-модели',
    color: '#BF00FF'
  },
  {
    icon: Sparkles,
    title: 'Генерация контента',
    description: 'От идей до готовых материалов',
    color: '#00FFFF'
  }
]

const videos = [
  { id: 1, title: 'Neon Dreams', category: 'AI Video', vimeoId: '123456789' },
  { id: 2, title: 'Cyber Flow', category: 'Motion', vimeoId: '123456790' },
  { id: 3, title: 'Digital Twin', category: 'Avatar', vimeoId: '123456791' },
  { id: 4, title: 'Abstract Mind', category: 'Art', vimeoId: '123456792' },
]

// ============================================
// MAGAZINE WORDS BACKGROUND - AI MODELS
// ============================================
const magazineWords = [
  // Video Generation Models
  'Sora', 'Runway', 'Pika', 'Kling', 'Luma', 'Gen-3',
  'Stable Video', 'AnimateDiff', 'ModelScope', 'Zeroscope',
  'Haiper', 'Vidu', 'CogVideo', 'Open-Sora',
  // Image Generation Models
  'Flux', 'Midjourney', 'Stable Diffusion', 'DALL-E', 'SDXL',
  'Playground', 'Ideogram', 'Leonardo', 'Kandinsky', 'Firefly',
  // Audio/Music Models
  'Suno', 'Udio', 'ElevenLabs', 'Bark', 'AudioCraft',
  'Stable Audio', 'MusicGen', 'Riffusion', 'Mubert', 'Jukebox',
  // ComfyUI Popular
  'ComfyUI', 'ControlNet', 'IP-Adapter', 'AnimateDiff', 'InstantID',
  'FaceRestore', 'Ultimate SD', 'Detailer', 'ReActor', 'Deforum'
]

const premiumFonts = [
  { family: 'Georgia, serif', weight: 'normal' },
  { family: 'Times New Roman, serif', weight: 'bold' },
  { family: 'Palatino, serif', weight: 'normal' },
  { family: 'Baskerville, serif', weight: 'bold' },
]

type AnimationStyle = 
  | 'typewriter' 
  | 'fade-scale' 
  | 'slide-reveal'
  | 'letter-scatter'
  | 'zoom-through'
  | 'rotate-in'
  | 'blur-focus'
  | 'glitch-in'

type WordInstance = {
  id: number
  text: string
  x: number
  y: number
  targetX: number
  targetY: number
  rotation: number
  targetRotation: number
  scale: number
  targetScale: number
  opacity: number
  targetOpacity: number
  fontSize: number
  font: typeof premiumFonts[0]
  color: string
  animation: AnimationStyle
  progress: number
  phase: 'entering' | 'visible' | 'exiting' | 'dead'
  lifeTime: number
  maxLife: number
  delay: number
  letterSpacing: number
  blur: number
  letters: { char: string; x: number; y: number; rotation: number; scale: number; opacity: number }[]
}

function MagazineWordsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wordsRef = useRef<WordInstance[]>([])
  const nextIdRef = useRef(0)
  const lastSpawnRef = useRef(0)

  const colors = [
    'rgba(255,255,255,0.06)',
    'rgba(255,255,255,0.04)',
    'rgba(228,255,26,0.05)',
    'rgba(191,0,255,0.04)',
    'rgba(57,255,20,0.03)',
    'rgba(255,255,255,0.08)',
  ]

  const animationStyles: AnimationStyle[] = [
    'typewriter', 'fade-scale', 'slide-reveal', 'letter-scatter',
    'zoom-through', 'rotate-in', 'blur-focus', 'glitch-in'
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 4
    }
    resize()
    window.addEventListener('resize', resize)

    // Spawn initial words
    for (let i = 0; i < 8; i++) {
      spawnWord(Date.now() + i * 500)
    }

    function spawnWord(now: number) {
      const word = magazineWords[Math.floor(Math.random() * magazineWords.length)]
      const fontSize = Math.random() * 120 + 40
      const animation = animationStyles[Math.floor(Math.random() * animationStyles.length)]
      
      // Random position with some margin
      const margin = 100
      const x = margin + Math.random() * (canvas.width - margin * 2)
      const y = margin + Math.random() * (canvas.height - margin * 2)
      
      // Initial state based on animation
      let initialX = x, initialY = y, initialRotation = 0, initialScale = 1, initialOpacity = 0, blur = 0
      
      switch (animation) {
        case 'slide-reveal':
          initialX = Math.random() > 0.5 ? -200 : canvas.width + 200
          initialRotation = (Math.random() - 0.5) * 15
          break
        case 'zoom-through':
          initialScale = Math.random() > 0.5 ? 0.1 : 3
          break
        case 'rotate-in':
          initialRotation = Math.random() > 0.5 ? -90 : 90
          initialScale = 0.5
          break
        case 'blur-focus':
          blur = 20
          break
        case 'letter-scatter':
          initialScale = 0.3
          break
      }

      const letters = word.split('').map((char) => ({
        char,
        x: animation === 'letter-scatter' ? (Math.random() - 0.5) * 200 : 0,
        y: animation === 'letter-scatter' ? (Math.random() - 0.5) * 200 : 0,
        rotation: animation === 'letter-scatter' ? (Math.random() - 0.5) * 360 : 0,
        scale: animation === 'letter-scatter' ? Math.random() * 0.5 + 0.5 : 1,
        opacity: animation === 'letter-scatter' ? 0 : 1
      }))

      const wordInstance: WordInstance = {
        id: nextIdRef.current++,
        text: word,
        x: initialX,
        y: initialY,
        targetX: x,
        targetY: y,
        rotation: initialRotation,
        targetRotation: (Math.random() - 0.5) * 8,
        scale: initialScale,
        targetScale: 0.7 + Math.random() * 0.6,
        opacity: initialOpacity,
        targetOpacity: 0.6 + Math.random() * 0.4,
        fontSize,
        font: premiumFonts[Math.floor(Math.random() * premiumFonts.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        animation,
        progress: 0,
        phase: 'entering',
        lifeTime: 0,
        maxLife: 8000 + Math.random() * 6000, // 8-14 seconds
        delay: 0,
        letterSpacing: Math.random() * 20 - 5,
        blur,
        letters
      }

      wordsRef.current.push(wordInstance)
    }

    function updateWord(word: WordInstance, deltaTime: number) {
      const speed = deltaTime / 1000
      
      switch (word.phase) {
        case 'entering':
          word.progress += speed * 0.8
          
          // Animate based on style
          word.x += (word.targetX - word.x) * 0.05
          word.y += (word.targetY - word.y) * 0.05
          word.rotation += (word.targetRotation - word.rotation) * 0.08
          word.scale += (word.targetScale - word.scale) * 0.06
          word.opacity += (word.targetOpacity - word.opacity) * 0.05
          word.blur *= 0.95
          
          // Letter animations for scatter
          if (word.animation === 'letter-scatter') {
            word.letters.forEach((letter) => {
              letter.x *= 0.92
              letter.y *= 0.92
              letter.rotation *= 0.9
              letter.scale += (1 - letter.scale) * 0.08
              letter.opacity += (1 - letter.opacity) * 0.1
            })
          }
          
          if (word.progress >= 1) {
            word.phase = 'visible'
            word.progress = 0
          }
          break
          
        case 'visible':
          word.lifeTime += deltaTime
          
          // Gentle floating
          const floatAmount = 2
          word.x += Math.sin(word.lifeTime * 0.001) * floatAmount * 0.02
          word.y += Math.cos(word.lifeTime * 0.0008) * floatAmount * 0.02
          
          if (word.lifeTime >= word.maxLife) {
            word.phase = 'exiting'
          }
          break
          
        case 'exiting':
          word.progress += speed * 1.2
          
          // Exit animation
          switch (word.animation) {
            case 'zoom-through':
              word.scale *= 1.08
              word.opacity *= 0.92
              break
            case 'slide-reveal':
              word.x += (Math.random() > 0.5 ? 1 : -1) * 15
              word.opacity *= 0.9
              break
            case 'letter-scatter':
              word.letters.forEach((letter) => {
                letter.x += (Math.random() - 0.5) * 8
                letter.y += (Math.random() - 0.5) * 8
                letter.rotation += (Math.random() - 0.5) * 20
                letter.opacity *= 0.9
              })
              word.opacity *= 0.95
              break
            default:
              word.opacity *= 0.94
              word.scale *= 0.98
          }
          
          if (word.progress >= 1 || word.opacity < 0.01) {
            word.phase = 'dead'
          }
          break
      }
    }

    function drawWord(ctx: CanvasRenderingContext2D, word: WordInstance) {
      ctx.save()
      ctx.translate(word.x, word.y)
      ctx.rotate((word.rotation * Math.PI) / 180)
      ctx.scale(word.scale, word.scale)
      ctx.globalAlpha = word.opacity
      
      if (word.blur > 0.5) {
        ctx.filter = `blur(${word.blur}px)`
      }
      
      ctx.font = `${word.font.weight} ${word.fontSize}px ${word.font.family}`
      ctx.fillStyle = word.color
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      
      // Apply letter spacing
      ctx.letterSpacing = `${word.letterSpacing}px`
      
      // Draw word
      if (word.animation === 'letter-scatter' || word.animation === 'glitch-in') {
        // Draw individual letters
        let offsetX = 0
        const metrics = ctx.measureText(word.text)
        const startX = -metrics.width / 2
        
        word.letters.forEach((letter, i) => {
          ctx.save()
          const charWidth = ctx.measureText(letter.char).width
          ctx.translate(startX + offsetX + charWidth / 2 + letter.x, letter.y)
          ctx.rotate((letter.rotation * Math.PI) / 180)
          ctx.scale(letter.scale, letter.scale)
          ctx.globalAlpha = word.opacity * letter.opacity
          ctx.fillText(letter.char, 0, 0)
          ctx.restore()
          offsetX += charWidth + word.letterSpacing
        })
      } else if (word.animation === 'typewriter') {
        // Typewriter effect
        const visibleChars = Math.floor(word.progress * word.text.length)
        const visibleText = word.text.slice(0, Math.max(1, visibleChars))
        ctx.fillText(visibleText, 0, 0)
      } else {
        ctx.fillText(word.text, 0, 0)
      }
      
      ctx.restore()
    }

    let lastTime = performance.now()
    let animationId: number

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime
      lastTime = currentTime
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Spawn new words periodically
      if (currentTime - lastSpawnRef.current > 1500 && wordsRef.current.length < 15) {
        spawnWord(currentTime)
        lastSpawnRef.current = currentTime
      }
      
      // Update and draw words
      wordsRef.current.forEach(word => {
        updateWord(word, deltaTime)
        drawWord(ctx, word)
      })
      
      // Remove dead words
      wordsRef.current = wordsRef.current.filter(w => w.phase !== 'dead')
      
      animationId = requestAnimationFrame(animate)
    }

    animate(performance.now())

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

// ============================================
// ANIMATED BACKGROUND
// ============================================
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Array<{
    x: number
    y: number
    size: number
    speedY: number
    speedX: number
    color: string
    opacity: number
  }>>([])

  const colors = ['#E4FF1A', '#39FF14', '#BF00FF', '#00FFFF', '#FF6B35']

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles
    const particleCount = 40
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedY: -(Math.random() * 0.3 + 0.1),
      speedX: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.4 + 0.2
    }))

    let animationId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach(p => {
        p.y += p.speedY
        p.x += p.speedX

        if (p.y < -10) {
          p.y = canvas.height + 10
          p.x = Math.random() * canvas.width
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity
        ctx.shadowBlur = 15
        ctx.shadowColor = p.color
        ctx.fill()
      })

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="bg-particles">
      <canvas ref={canvasRef} className="absolute inset-0" />
      
      {/* Ambient orbs */}
      <div 
        className="ambient-orb"
        style={{
          width: '600px',
          height: '600px',
          background: 'rgba(191, 0, 255, 0.12)',
          top: '-200px',
          right: '-200px',
        }}
      />
      <div 
        className="ambient-orb"
        style={{
          width: '500px',
          height: '500px',
          background: 'rgba(228, 255, 26, 0.1)',
          bottom: '-150px',
          left: '-150px',
          animationDelay: '-7s'
        }}
      />
      <div 
        className="ambient-orb"
        style={{
          width: '400px',
          height: '400px',
          background: 'rgba(0, 255, 255, 0.08)',
          top: '30%',
          left: '50%',
          animationDelay: '-14s'
        }}
      />
    </div>
  )
}

// ============================================
// NAVIGATION
// ============================================
function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`nav-fixed ${scrolled ? 'scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-baseline gap-1">
          <span className="nav-logo">MOZHEM</span>
          <span className="nav-logo-ai text-sm font-medium">AI</span>
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <button onClick={() => scrollTo('capabilities')} className="nav-link-item">
            Возможности
          </button>
          <button onClick={() => scrollTo('gallery')} className="nav-link-item">
            Галерея
          </button>
          <button onClick={() => scrollTo('about')} className="nav-link-item">
            О нас
          </button>
          <button onClick={() => scrollTo('contact')} className="nav-link-item">
            Контакты
          </button>
        </div>
        
        {/* Mobile Nav */}
        <div className="flex md:hidden items-center gap-6">
          <button onClick={() => scrollTo('capabilities')} className="nav-link-item text-xs">Возможности</button>
          <button onClick={() => scrollTo('contact')} className="nav-link-item text-xs">Контакты</button>
        </div>
      </div>
    </nav>
  )
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / 80
    const y = (e.clientY - rect.top - rect.height / 2) / 80
    setMousePos({ x, y })
  }, [])

  return (
    <section 
      className="min-h-screen flex flex-col items-center justify-center relative"
      onMouseMove={handleMouseMove}
    >
      <div 
        ref={containerRef}
        className="relative z-10 text-center px-4"
        style={{
          transform: `perspective(1000px) rotateY(${mousePos.x * 0.4}deg) rotateX(${-mousePos.y * 0.25}deg)`,
          transition: 'transform 0.15s ease-out'
        }}
      >
        {/* Main Title */}
        <div className="relative flex flex-col items-center">
          {/* MOZHEM - Magazine Style */}
          <h1 className="hero-title-mozhem flex items-center justify-center whitespace-nowrap">
            <span className="letter-reveal letter-magazine" style={{ animationDelay: '0s' }}>M</span>
            <span className="letter-reveal letter-magazine" style={{ animationDelay: '0.08s' }}>O</span>
            <span className="letter-reveal letter-magazine" style={{ animationDelay: '0.16s' }}>Z</span>
            <span className="letter-reveal letter-magazine" style={{ animationDelay: '0.24s' }}>H</span>
            <span className="letter-reveal letter-magazine" style={{ animationDelay: '0.32s' }}>E</span>
            <span className="letter-reveal letter-magazine" style={{ animationDelay: '0.40s' }}>M</span>
          </h1>
          
          {/* AI - Colorful Gradient */}
          <div className="hero-title-ai mt-2 md:mt-4 letter-reveal" style={{ animationDelay: '0.6s' }}>
            AI
          </div>
          
          {/* Reflection */}
          <div className="title-reflection hero-title-mozhem flex items-center justify-center whitespace-nowrap select-none absolute top-full" aria-hidden="true">
            <span>MOZHEM</span>
          </div>
        </div>
        
        {/* Subtitle */}
        <div className="mt-6 flex items-center justify-center gap-4 reveal-up delay-5">
          <div className="h-px w-8 md:w-12 bg-gradient-to-r from-transparent to-white/30" />
          <p className="subtitle-text">AI Content Generation</p>
          <div className="h-px w-8 md:w-12 bg-gradient-to-l from-transparent to-white/30" />
        </div>
        
        {/* Tagline */}
        <p className="tagline-text mt-4 max-w-md mx-auto reveal-up delay-6">
          Видео, изображения, аватары — любой контент с помощью AI
        </p>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
      </div>
    </section>
  )
}

// ============================================
// CAPABILITIES SECTION - PREMIUM MAGAZINE STYLE
// ============================================

// Neural network animation types
type NeuralAnimation = 'pulse-network' | 'wave-flow' | 'constellation' | 'circuit-flow'

function NeuralCanvas({ color, type, isHovered }: { color: string, type: NeuralAnimation, isHovered: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Larger canvas to extend beyond card - flows across entire area
    canvas.width = 800
    canvas.height = 700

    // Neural nodes
    const nodes: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      pulsePhase: number
      connections: number[]
    }> = []

    // Create neural network structure - spread across entire canvas
    const nodeCount = type === 'constellation' ? 25 : 35
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 3 + 1.5,
        pulsePhase: Math.random() * Math.PI * 2,
        connections: []
      })
    }

    // Create more connections for flowing network
    nodes.forEach((node, i) => {
      const connectionCount = type === 'circuit-flow' ? 5 : 4
      for (let j = 0; j < connectionCount; j++) {
        const targetIndex = Math.floor(Math.random() * nodes.length)
        if (targetIndex !== i && !node.connections.includes(targetIndex)) {
          node.connections.push(targetIndex)
        }
      }
    })

    // Pulse particles traveling along connections
    const pulses: Array<{
      fromNode: number
      toNode: number
      progress: number
      speed: number
    }> = []

    let animationId: number
    let frame = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++

      const time = frame * 0.02

      // Update and draw based on animation type
      nodes.forEach((node, i) => {
        // Movement
        if (type === 'wave-flow') {
          // Wavy movement pattern
          node.x += Math.sin(time + i * 0.5) * 0.6
          node.y += Math.cos(time * 0.7 + i * 0.3) * 0.6
        } else if (type === 'circuit-flow') {
          // More structured movement
          node.x += node.vx * 0.8 * (isHovered ? 2.5 : 1.5)
          node.y += node.vy * 0.8 * (isHovered ? 2.5 : 1.5)
        } else {
          node.x += node.vx * (isHovered ? 2 : 1)
          node.y += node.vy * (isHovered ? 2 : 1)
        }

        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1

        node.x = Math.max(0, Math.min(canvas.width, node.x))
        node.y = Math.max(0, Math.min(canvas.height, node.y))
      })

      // Draw connections
      nodes.forEach((node, i) => {
        node.connections.forEach(targetIndex => {
          const target = nodes[targetIndex]
          if (!target) return

          const dx = target.x - node.x
          const dy = target.y - node.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = type === 'constellation' ? 350 : 300

          if (dist < maxDist) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)

            if (type === 'circuit-flow') {
              // Right angle connections for circuit
              const midX = node.x + dx * 0.5
              ctx.lineTo(midX, node.y)
              ctx.lineTo(midX, target.y)
              ctx.lineTo(target.x, target.y)
            } else if (type === 'wave-flow') {
              // Curved connections for wave
              const midX = (node.x + target.x) / 2
              const midY = (node.y + target.y) / 2 + Math.sin(time * 2 + i) * 20
              ctx.quadraticCurveTo(midX, midY, target.x, target.y)
            } else {
              ctx.lineTo(target.x, target.y)
            }

            const opacity = (1 - dist / maxDist) * (isHovered ? 0.6 : 0.35)
            ctx.strokeStyle = color
            ctx.globalAlpha = opacity
            ctx.lineWidth = type === 'pulse-network' ? 2 : 1.5
            ctx.stroke()
          }
        })
      })

      // Draw nodes
      nodes.forEach((node, i) => {
        const pulse = Math.sin(time * 2 + node.pulsePhase) * 0.5 + 0.5
        const radius = node.radius * (isHovered ? 1.8 + pulse * 0.6 : 1.3 + pulse * 0.4)

        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = isHovered ? 0.95 : 0.7
        ctx.fill()

        // Glow effect - always visible
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius * 3, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = isHovered ? 0.2 : 0.1
        ctx.fill()
      })

      // Type-specific effects
      if (type === 'pulse-network') {
        // Send pulses along connections
        if (frame % 20 === 0) {
          const randomNode = Math.floor(Math.random() * nodes.length)
          const connections = nodes[randomNode].connections
          if (connections.length > 0) {
            pulses.push({
              fromNode: randomNode,
              toNode: connections[Math.floor(Math.random() * connections.length)],
              progress: 0,
              speed: 0.04 + Math.random() * 0.03
            })
          }
        }

        // Draw and update pulses
        pulses.forEach((pulse, idx) => {
          const from = nodes[pulse.fromNode]
          const to = nodes[pulse.toNode]
          if (!from || !to) return

          const x = from.x + (to.x - from.x) * pulse.progress
          const y = from.y + (to.y - from.y) * pulse.progress

          ctx.beginPath()
          ctx.arc(x, y, isHovered ? 5 : 4, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.globalAlpha = isHovered ? 0.95 : 0.7
          ctx.shadowBlur = 20
          ctx.shadowColor = color
          ctx.fill()
          ctx.shadowBlur = 0

          pulse.progress += pulse.speed
          if (pulse.progress >= 1) {
            pulses.splice(idx, 1)
          }
        })
      }

      if (type === 'constellation') {
        // Star burst effect from center
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        nodes.forEach((node, i) => {
          const dx = node.x - centerX
          const dy = node.y - centerY
          const angle = Math.atan2(dy, dx)
          const dist = Math.sqrt(dx * dx + dy * dy)
          
          const rayLength = dist * (0.5 + Math.sin(time * 3 + i) * 0.3)
          const endX = centerX + Math.cos(angle) * rayLength
          const endY = centerY + Math.sin(angle) * rayLength

          ctx.beginPath()
          ctx.moveTo(centerX, centerY)
          ctx.lineTo(endX, endY)
          ctx.strokeStyle = color
          ctx.globalAlpha = isHovered ? 0.2 : 0.12
          ctx.lineWidth = isHovered ? 1 : 0.7
          ctx.stroke()
        })
      }

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationId)
  }, [color, type, isHovered])

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute"
      style={{ 
        top: '-150px',
        left: '-150px',
        right: '-150px',
        bottom: '-150px',
        width: 'calc(100% + 300px)',
        height: 'calc(100% + 300px)',
        opacity: isHovered ? 1 : 0.7,
        pointerEvents: 'none'
      }}
    />
  )
}

const neuralTypes: NeuralAnimation[] = ['pulse-network', 'wave-flow', 'constellation', 'circuit-flow']

// Animation descriptions for debugging
const neuralDescriptions: Record<NeuralAnimation, string> = {
  'pulse-network': 'Пульсирующая сеть',
  'wave-flow': 'Волновой поток',
  'constellation': 'Созвездие',
  'circuit-flow': 'Цепь сигналов'
}

function CapabilityCard({ cap, index, visible }: { cap: typeof capabilities[0], index: number, visible: boolean }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = cap.icon
  const neuralType = neuralTypes[index]

  return (
    <div
      className={`capability-card ${visible ? 'visible' : ''} ${isHovered ? 'hovered' : ''}`}
      style={{ 
        transitionDelay: `${index * 0.15}s`,
        '--card-color': cap.color 
      } as React.CSSProperties}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Neural network background */}
      <NeuralCanvas color={cap.color} type={neuralType} isHovered={isHovered} />
      
      {/* Content */}
      <div className="capability-content">
        <div className="capability-icon-wrap" style={{ color: cap.color }}>
          <Icon className="w-14 h-14 md:w-20 md:h-20" strokeWidth={0.8} />
        </div>
        
        <div className="capability-text">
          <span className="capability-number">0{index + 1}</span>
          <h3 className="capability-title">{cap.title}</h3>
          <p className="capability-desc">{cap.description}</p>
        </div>
        
        {/* Animated line */}
        <div className="capability-line">
          <div className="capability-line-fill" style={{ background: cap.color }} />
        </div>
      </div>
      
      {/* Hover indicator */}
      <div className="capability-indicator" style={{ color: cap.color }}>
        <span className="capability-dot" style={{ background: cap.color }} />
        <span>Активно</span>
      </div>
    </div>
  )
}

function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="capabilities" ref={sectionRef} className="capabilities-section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="capabilities-header">
          <div className="capabilities-header-line" />
          <p className="capabilities-label">Возможности</p>
          <h2 className="capabilities-title">
            Что мы <span className="highlight">создаём</span>
          </h2>
          <div className="capabilities-header-line" />
        </div>
        
        {/* Cards Grid */}
        <div className="capabilities-grid">
          {capabilities.map((cap, index) => (
            <CapabilityCard key={index} cap={cap} index={index} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}

const videoColors = ['#E4FF1A', '#39FF14', '#BF00FF', '#00FFFF']

// New animation types for video gallery
type VideoNeuralType = 'spiral-dna' | 'grid-matrix' | 'aurora-waves' | 'data-stream'
const videoNeuralTypes: VideoNeuralType[] = ['spiral-dna', 'grid-matrix', 'aurora-waves', 'data-stream']

// Video Neural Canvas with different animations
function VideoNeuralCanvas({ color, type, isHovered }: { color: string, type: VideoNeuralType, isHovered: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 600
    canvas.height = 500

    let animationId: number
    let frame = 0

    // Different animation based on type
    if (type === 'spiral-dna') {
      // DNA spiral animation
      const strands: Array<{ angle: number; y: number; radius: number; phase: number }> = []
      for (let i = 0; i < 40; i++) {
        strands.push({
          angle: (i / 40) * Math.PI * 4,
          y: (i / 40) * canvas.height,
          radius: 80,
          phase: i * 0.3
        })
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        frame++
        const time = frame * 0.02

        strands.forEach((strand, i) => {
          const x1 = canvas.width / 2 + Math.cos(strand.angle + time) * strand.radius
          const x2 = canvas.width / 2 + Math.cos(strand.angle + time + Math.PI) * strand.radius
          const y = strand.y + Math.sin(time + strand.phase) * 10

          // Draw connection between strands
          ctx.beginPath()
          ctx.moveTo(x1, y)
          ctx.lineTo(x2, y)
          ctx.strokeStyle = color
          ctx.globalAlpha = isHovered ? 0.3 : 0.1
          ctx.lineWidth = 1
          ctx.stroke()

          // Draw nodes
          ctx.beginPath()
          ctx.arc(x1, y, isHovered ? 3 : 2, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.globalAlpha = isHovered ? 0.8 : 0.4
          ctx.fill()

          ctx.beginPath()
          ctx.arc(x2, y, isHovered ? 3 : 2, 0, Math.PI * 2)
          ctx.fill()
        })

        ctx.globalAlpha = 1
        animationId = requestAnimationFrame(animate)
      }
      animate()
    } else if (type === 'grid-matrix') {
      // Digital matrix grid
      const gridSize = 30
      const cols = Math.ceil(canvas.width / gridSize)
      const rows = Math.ceil(canvas.height / gridSize)
      const cells: Array<{ x: number; y: number; brightness: number; targetBrightness: number }> = []

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          cells.push({
            x: i * gridSize + gridSize / 2,
            y: j * gridSize + gridSize / 2,
            brightness: Math.random(),
            targetBrightness: Math.random()
          })
        }
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        frame++

        cells.forEach((cell) => {
          if (Math.random() < 0.02) {
            cell.targetBrightness = Math.random()
          }
          cell.brightness += (cell.targetBrightness - cell.brightness) * 0.1

          const alpha = cell.brightness * (isHovered ? 0.6 : 0.2)
          ctx.beginPath()
          ctx.arc(cell.x, cell.y, isHovered ? 2 : 1.5, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.globalAlpha = alpha
          ctx.fill()
        })

        // Draw some connections
        ctx.strokeStyle = color
        ctx.lineWidth = 0.5
        cells.forEach((cell, i) => {
          if (cell.brightness > 0.5 && i < cells.length - 1) {
            const nextCell = cells[i + 1]
            if (nextCell && nextCell.brightness > 0.3) {
              ctx.beginPath()
              ctx.moveTo(cell.x, cell.y)
              ctx.lineTo(nextCell.x, nextCell.y)
              ctx.globalAlpha = (cell.brightness + nextCell.brightness) * 0.1 * (isHovered ? 1 : 0.5)
              ctx.stroke()
            }
          }
        })

        ctx.globalAlpha = 1
        animationId = requestAnimationFrame(animate)
      }
      animate()
    } else if (type === 'aurora-waves') {
      // Aurora wave animation
      const waves: Array<{ points: { x: number; y: number }[]; offset: number; amplitude: number }> = []
      for (let w = 0; w < 5; w++) {
        const points = []
        for (let x = 0; x <= canvas.width; x += 20) {
          points.push({ x, y: canvas.height / 2 })
        }
        waves.push({ points, offset: w * 0.5, amplitude: 30 + w * 15 })
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        frame++
        const time = frame * 0.02

        waves.forEach((wave, waveIndex) => {
          wave.points.forEach((point, i) => {
            point.y = canvas.height / 2 + 
              Math.sin(time + wave.offset + i * 0.1) * wave.amplitude +
              Math.cos(time * 0.5 + i * 0.05) * wave.amplitude * 0.5
          })

          ctx.beginPath()
          ctx.moveTo(wave.points[0].x, wave.points[0].y)
          wave.points.forEach((point) => {
            ctx.lineTo(point.x, point.y)
          })
          ctx.strokeStyle = color
          ctx.globalAlpha = (0.1 + waveIndex * 0.05) * (isHovered ? 2 : 1)
          ctx.lineWidth = 1.5
          ctx.stroke()

          // Draw nodes at intersections
          wave.points.forEach((point, i) => {
            if (i % 3 === 0) {
              ctx.beginPath()
              ctx.arc(point.x, point.y, isHovered ? 3 : 2, 0, Math.PI * 2)
              ctx.fillStyle = color
              ctx.globalAlpha = isHovered ? 0.7 : 0.3
              ctx.fill()
            }
          })
        })

        ctx.globalAlpha = 1
        animationId = requestAnimationFrame(animate)
      }
      animate()
    } else if (type === 'data-stream') {
      // Data stream / falling particles
      const particles: Array<{ x: number; y: number; speed: number; length: number; opacity: number }> = []
      for (let i = 0; i < 50; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: 1 + Math.random() * 3,
          length: 10 + Math.random() * 30,
          opacity: 0.1 + Math.random() * 0.5
        })
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        frame++

        particles.forEach((p) => {
          p.y += p.speed * (isHovered ? 2 : 1)
          if (p.y > canvas.height + p.length) {
            p.y = -p.length
            p.x = Math.random() * canvas.width
          }

          // Draw trail
          const gradient = ctx.createLinearGradient(p.x, p.y - p.length, p.x, p.y)
          gradient.addColorStop(0, 'transparent')
          gradient.addColorStop(1, color)

          ctx.beginPath()
          ctx.moveTo(p.x, p.y - p.length)
          ctx.lineTo(p.x, p.y)
          ctx.strokeStyle = gradient
          ctx.globalAlpha = p.opacity * (isHovered ? 1.5 : 1)
          ctx.lineWidth = isHovered ? 2 : 1
          ctx.stroke()

          // Draw head
          ctx.beginPath()
          ctx.arc(p.x, p.y, isHovered ? 2 : 1.5, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.globalAlpha = p.opacity * (isHovered ? 1 : 0.8)
          ctx.fill()
        })

        ctx.globalAlpha = 1
        animationId = requestAnimationFrame(animate)
      }
      animate()
    }

    return () => cancelAnimationFrame(animationId)
  }, [color, type, isHovered])

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute"
      style={{ 
        top: '-100px',
        left: '-100px',
        right: '-100px',
        bottom: '-100px',
        width: 'calc(100% + 200px)',
        height: 'calc(100% + 200px)',
        opacity: isHovered ? 0.9 : 0.4,
        pointerEvents: 'none'
      }}
    />
  )
}

function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="gallery-section">
      <div className="gallery-container">
        {/* Header */}
        <div className="gallery-header">
          <div className="gallery-header-line" />
          <p className="gallery-label">Галерея</p>
          <h2 className="gallery-title">
            Наши <span className="highlight">работы</span>
          </h2>
          <div className="gallery-header-line" />
        </div>
        
        {/* Video grid - all 4 visible */}
        <div className="videos-grid">
          {videos.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Single video card - same style as capabilities
function VideoCard({ video, index, visible }: { video: typeof videos[0], index: number, visible: boolean }) {
  const [isHovered, setIsHovered] = useState(false)
  const videoColor = videoColors[index % videoColors.length]
  const videoNeuralType = videoNeuralTypes[index]
  
  return (
    <div 
      className={`video-card-item ${visible ? 'visible' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transitionDelay: `${index * 0.15}s`, '--card-color': videoColor } as React.CSSProperties}
    >
      {/* Neural network background */}
      <VideoNeuralCanvas color={videoColor} type={videoNeuralType} isHovered={isHovered} />
      
      {/* Content */}
      <div className="video-card-content">
        <div className="video-card-icon" style={{ color: videoColor }}>
          <Video className="w-12 h-12 md:w-16 md:h-16" strokeWidth={0.8} />
        </div>
        
        <div className="video-card-text">
          <span className="video-card-number">{String(index + 10).padStart(2, '0')}</span>
          <h3 className="video-card-title">{video.title}</h3>
          <p className="video-card-category">{video.category}</p>
        </div>
        
        {/* Animated line */}
        <div className="video-card-line">
          <div className="video-card-line-fill" style={{ background: videoColor }} />
        </div>
      </div>
      
      {/* Hover indicator */}
      <div className="video-card-indicator" style={{ color: videoColor }}>
        <span className="video-card-dot" style={{ background: videoColor }} />
        <span>Смотреть</span>
      </div>
    </div>
  )
}

// ============================================
// ABOUT / CTA SECTION
// ============================================
function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" ref={sectionRef} className="section-padding relative">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Header */}
        <p className="section-label mb-4 reveal-up">О нас</p>
        <h2 className="section-title mb-6 reveal-up delay-1">
          AI-студия <span style={{ color: '#BF00FF' }}>нового</span> поколения
        </h2>
        
        <p className="tagline-text max-w-xl mx-auto mb-10 reveal-up delay-2">
          Мы превращаем идеи в визуальный контент с помощью передовых технологий искусственного интеллекта. Видео, изображения, аватары — всё создаётся быстрее, чем вы думаете.
        </p>
        
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={scrollToContact}
            className={`btn-acid-primary ${visible ? 'btn-reveal' : 'opacity-0'}`}
            style={{ animationDelay: '0.4s' }}
          >
            Начать
            <Sparkles className="inline-block ml-2 w-4 h-4" />
          </button>
          <button 
            onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className={`btn-acid-secondary ${visible ? 'btn-reveal' : 'opacity-0'}`}
            style={{ animationDelay: '0.5s' }}
          >
            Узнать больше
          </button>
        </div>
      </div>
    </section>
  )
}

// ============================================
// CONTACT / FOOTER SECTION
// ============================================
function ContactSection() {
  return (
    <footer id="contact" className="section-padding relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main content */}
        <div className="text-center mb-12">
          <p className="section-label mb-4">Контакты</p>
          <h2 className="section-title mb-6">
            <span style={{ color: '#E4FF1A' }}>Свяжитесь</span> с нами
          </h2>
        </div>
        
        {/* Telegram & QR */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Telegram Widget */}
          <a 
            href="https://t.me/mozhem"
            target="_blank"
            rel="noopener noreferrer"
            className="telegram-widget"
          >
            <Send className="w-5 h-5 telegram-icon" />
            <span className="font-sans text-sm font-medium">Telegram-канал</span>
          </a>
          
          {/* QR Code Placeholder */}
          <div className="qr-container text-center">
            <div className="w-24 h-24 bg-white/10 flex items-center justify-center mb-2">
              <span className="text-white/30 text-xs">QR</span>
            </div>
            <p className="text-xs text-white/40 font-sans">Telegram-бот</p>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-baseline gap-1">
            <span className="font-display text-base tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>MOZHEM</span>
            <span className="nav-logo-ai text-xs font-medium">AI</span>
          </div>
          
          {/* Copyright */}
          <p className="text-xs text-white/25 font-sans">© 2025 MOZHEM AI</p>
        </div>
      </div>
    </footer>
  )
}

// ============================================
// MAIN PAGE
// ============================================
export default function Home() {
  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '-30px' }
    )

    const elements = document.querySelectorAll('.reveal-up, .reveal-scale')
    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="relative bg-black min-h-screen">
      <MagazineWordsBackground />
      <ParticleBackground />
      <Navigation />
      
      <HeroSection />
      <CapabilitiesSection />
      <GallerySection />
      <AboutSection />
      <ContactSection />
    </main>
  )
}
