import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import Pixel from '../assets/Pixel'

function Cloud({ top, scale = 1, duration = 70, delay = 0, opacity = 0.85, hideOnMobile = false }) {
  return (
    <motion.div
      className={`absolute ${hideOnMobile ? 'hidden md:block' : ''}`}
      style={{ top: `${top}%`, opacity }}
      initial={{ x: '-15vw' }}
      animate={{ x: '115vw' }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}>
        <div
          style={{
            width: 140,
            height: 44,
            borderRadius: 999,
            background: 'white',
            boxShadow:
              '40px -14px 0 6px white, -22px -8px 0 4px white, 70px -2px 0 6px white, -50px 4px 0 4px white, 22px -22px 0 0 white'
          }}
        />
      </div>
    </motion.div>
  )
}

const TwinkleStar = ({ top, left, size = 4, delay = 0 }) => (
  <div
    className="absolute rounded-full"
    style={{
      top: `${top}%`,
      left: `${left}%`,
      width: size,
      height: size,
      background: 'white',
      boxShadow: '0 0 6px white',
      animation: `twinkle 2.4s ease-in-out ${delay}s infinite`
    }}
  />
)

function Floater({
  id, size, top, left, right, bottom,
  delay = 0, duration = 3, amplitude = 8,
  rotate = false, z = 10, hideOnMobile = false
}) {
  const pos = {}
  if (top !== undefined) pos.top = `${top}%`
  if (left !== undefined) pos.left = `${left}%`
  if (right !== undefined) pos.right = `${right}%`
  if (bottom !== undefined) pos.bottom = `${bottom}%`
  return (
    <motion.div
      className={`absolute pointer-events-none ${hideOnMobile ? 'hidden md:block' : ''}`}
      style={{ ...pos, zIndex: z, filter: 'drop-shadow(3px 3px 0 rgba(0,0,0,0.35))' }}
      animate={rotate ? { y: [0, -amplitude, 0], rotate: [-4, 4, -4] } : { y: [0, -amplitude, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Pixel id={id} size={size} />
    </motion.div>
  )
}

function Drifter({ id, size, top, duration = 60, delay = 0, reverse = false, z = 15 }) {
  return (
    <motion.div
      className="absolute pointer-events-none hidden md:block"
      style={{ top: `${top}%`, zIndex: z, filter: 'drop-shadow(3px 3px 0 rgba(0,0,0,0.35))' }}
      initial={{ x: reverse ? '115vw' : '-15vw', scaleX: reverse ? -1 : 1 }}
      animate={{ x: reverse ? '-15vw' : '115vw' }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Pixel id={id} size={size} />
      </motion.div>
    </motion.div>
  )
}

export default function Hero({ onEnter }) {
  const stars = useMemo(
    () => Array.from({ length: 14 }, () => ({
      top: Math.random() * 40,
      left: Math.random() * 100,
      size: 2 + Math.random() * 3,
      delay: Math.random() * 3
    })),
    []
  )

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center">
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 95%, #5BA8D6 0%, #3D8FC5 30%, #1F5B96 65%, #14366B 100%)'
        }}
      />

      <div className="absolute inset-0 z-0 pointer-events-none">
        {stars.map((s, i) => <TwinkleStar key={i} {...s} />)}
      </div>

      {/* CLOUDS — 2 mobile / 4 desktop */}
      <div className="absolute inset-0 z-[5] overflow-hidden pointer-events-none">
        <Cloud top={10} scale={1.0} duration={90}  delay={0}    opacity={0.9}/>
        <Cloud top={28} scale={0.9} duration={75}  delay={-30}  opacity={0.65}/>
        <Cloud top={48} scale={1.1} duration={100} delay={-60}  opacity={0.5} hideOnMobile/>
        <Cloud top={68} scale={0.8} duration={85}  delay={-15}  opacity={0.45} hideOnMobile/>
      </div>

      {/* JUNIMOS — 2 mobile / 4 desktop */}
      <Floater id="junimo_green"  size={64} top={14} left={6}   delay={0}   duration={4}   rotate />
      <Floater id="junimo_yellow" size={64} top={18} right={8}  delay={0.4} duration={4.5} rotate />
      <Floater id="junimo_red"    size={56} top={62} left={6}   delay={0.8} duration={5}   rotate hideOnMobile />
      <Floater id="junimo_orange" size={56} top={58} right={6}  delay={1.2} duration={4.2} rotate hideOnMobile />

      {/* FLOWERS — 1 mobile / 2 desktop */}
      <Floater id="sunflower" size={52} bottom={4} left={4}  delay={0.2} duration={3.2} rotate />
      <Floater id="tulip"     size={44} bottom={4} right={4} delay={0.6} duration={2.9} rotate hideOnMobile />

      {/* ANIMAIS — 1 mobile / 2 desktop */}
      <Floater id="cat"          size={72} bottom={7} left={36}  delay={0.2} duration={3.0} />
      <Floater id="chicken_blue" size={56} bottom={8} right={36} delay={0.9} duration={3.2} hideOnMobile />

      {/* DRIFTER (animal andando) — só desktop */}
      <Drifter id="chicken_golden" size={48} top={88} duration={70} delay={-30} />

      {/* ITEM TEMÁTICO — só desktop */}
      <Floater id="cowboy_hat" size={48} top={12} left={28} delay={0.3} duration={3.5} rotate z={12} hideOnMobile />

      {/* MAIN CONTENT */}
      <div className="relative z-30 flex flex-col items-center px-6 text-center max-w-4xl">
        <motion.div
          initial={{ y: -40, opacity: 0, scale: 0.7 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, type: 'spring', stiffness: 80 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="drop-shadow-[6px_6px_0_rgba(0,0,0,0.4)]"
          >
            <Pixel id="logo" size={500} style={{ width: 'clamp(260px, 60vw, 560px)', height: 'auto' }} />
          </motion.div>

          {/* Apenas o bolinho ao lado do logo, sem outros enfeites */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-4 -top-2 md:-right-20 md:-top-2"
          >
            <Pixel id="pink_cake" size={56} className="drop-shadow-[3px_3px_0_rgba(0,0,0,0.4)]" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 wood-sign px-6 py-4 rounded -rotate-1"
        >
          <h1 className="pixel-display text-2xl md:text-4xl text-stardew-parchment leading-tight">
            Você foi convidado para o<br />
            <span className="text-stardew-junimoYellow text-3xl md:text-5xl">aniversário da Emilly!</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="script-accent text-white text-2xl md:text-4xl mt-5 drop-shadow-[3px_3px_0_#3D2817]"
        >
          ~ Uma comemoração no Vale ~
        </motion.p>

        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1, type: 'spring', stiffness: 200 }}
          className="mt-8"
        >
          <button onClick={onEnter} className="pixel-btn group text-xl md:text-2xl">
            <span className="inline-block group-hover:rotate-12 transition-transform">✦</span>
            Ver Convite
            <span className="inline-block group-hover:-rotate-12 transition-transform">✦</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-14 text-white/85 pixel-display text-lg arrow-bounce"
        >
          ▼ role para descobrir mais ▼
        </motion.div>
      </div>

      <div className="absolute inset-0 z-[25] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.4) 100%)' }}
      />
    </section>
  )
}
