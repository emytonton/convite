import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import Hero from './components/Hero'
import EventInfo from './components/EventInfo'
import Characters from './components/Characters'
import Pixel from './assets/Pixel'

// Carrega TODAS as músicas de src/assets/music/ via import.meta.glob.
// Lida com qualquer nome (espaços, números, pontos, etc).
const musicModules = import.meta.glob('./assets/music/*.{mp3,ogg,wav}', { eager: true })
const overtureUrl = Object.values(musicModules)[0]?.default ?? null

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

function NavMenu() {
  const sections = [
    { id: 'evento', label: 'Convite' },
    { id: 'personagens', label: 'Personagens' }
  ]
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav className="fixed top-3 left-3 z-[10000] hidden md:flex flex-col gap-2">
      <div className="glass-menu px-3 py-2">
        <div className="flex items-center gap-2 mb-2">
          <Pixel id="junimo_green" size={28} />
          <span className="pixel-display text-lg text-stardew-ink">Menu</span>
        </div>
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className="block w-full text-left pixel-display text-stardew-ink hover:text-stardew-strawberryDeep hover:translate-x-1 transition-all text-lg"
          >
            <span className="text-stardew-gold">▸</span> {s.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

function MusicToggle({ playing, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      animate={{ y: [0, -3, 0] }}
      transition={{ y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }}
      className="fixed top-3 right-3 z-[10001] wood-sign flex items-center gap-2 px-3 py-2 rounded"
      aria-label={playing ? 'Desligar som' : 'Ligar som'}
      title={playing ? 'Pausar música' : 'Tocar música'}
    >
      <motion.div
        animate={playing ? { rotate: [0, -8, 8, 0] } : {}}
        transition={{ duration: 0.6, repeat: playing ? Infinity : 0 }}
      >
        <Pixel id="chicken_golden" size={32} />
      </motion.div>
      <span className="pixel-display text-base md:text-lg text-stardew-parchment leading-none">
        {playing ? '♪ ON' : '♪ OFF'}
      </span>
      {playing && (
        <div className="flex items-end gap-[2px] h-4 ml-1">
          {[0, 0.15, 0.3].map((d, i) => (
            <motion.span
              key={i}
              className="w-[3px] bg-stardew-junimoYellow inline-block"
              animate={{ height: ['30%', '100%', '30%'] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: d, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}
    </motion.button>
  )
}

function CursorLove() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const leave = () => setVisible(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseleave', leave)
    }
  }, [])
  return (
    <div
      className="pointer-events-none fixed z-[9999] hidden md:block"
      style={{
        left: pos.x + 14,
        top: pos.y + 14,
        opacity: visible ? 0.85 : 0,
        transition: 'opacity 200ms ease'
      }}
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Pixel id="dialogue_love" size={22} />
      </motion.div>
    </div>
  )
}

export default function App() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false
    })
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  // Configura o volume inicial
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35
    }
  }, [])

  const playMusic = async () => {
    if (!audioRef.current) return
    try {
      await audioRef.current.play()
      setPlaying(true)
    } catch (e) {
      setPlaying(false)
    }
  }

  const pauseMusic = () => {
    if (!audioRef.current) return
    audioRef.current.pause()
    setPlaying(false)
  }

  const toggleMusic = () => {
    if (playing) pauseMusic()
    else playMusic()
  }

  const handleEnter = () => {
    // O clique na "Ver Convite" é um gesto do usuário → libera o play sem bloqueio
    if (!playing) playMusic()
    setTimeout(() => {
      document.getElementById('evento')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <div className="relative w-full overflow-x-hidden">
      {/* Áudio sempre montado, controlado por refs */}
      {overtureUrl && (
        <audio
          ref={audioRef}
          src={overtureUrl}
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}

      <ScrollProgress />
      <NavMenu />
      <MusicToggle playing={playing} onToggle={toggleMusic} />
      <CursorLove />

      <Hero onEnter={handleEnter} />
      <EventInfo />
      <Characters />

      <footer className="relative z-30 py-6 text-center" style={{ background: '#070D24' }}>
        <div className="flex justify-center items-center gap-3 text-stardew-parchment/80 pixel-display text-lg">
          <Pixel id="junimo_green" size={28} />
          ✦
          <Pixel id="junimo_red" size={28} />
        </div>
      </footer>
    </div>
  )
}
