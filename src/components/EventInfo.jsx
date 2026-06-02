import React from 'react'
import { motion } from 'framer-motion'
import Pixel from '../assets/Pixel'
import { ASSETS } from '../assets/assets'

const InfoRow = ({ pixelId, pixelSize = 56, label, value, note, accent, i }) => (
  <motion.div
    initial={{ x: -30, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ delay: i * 0.12, duration: 0.5 }}
    className="flex items-center gap-4 p-4 rounded-sm border-2 border-stardew-ink/70 bg-stardew-parchment/90 hover:bg-stardew-parchment hover:translate-x-1 transition-all"
    style={{ boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.65)' }}
  >
    <div
      className="flex-shrink-0 w-16 h-16 flex items-center justify-center rounded-sm border-2 border-stardew-ink"
      style={{
        background: accent,
        boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.5)'
      }}
    >
      <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}>
        <Pixel id={pixelId} size={pixelSize} />
      </motion.div>
    </div>
    <div className="flex-1">
      <div className="pixel-display text-stardew-ink/70 text-lg leading-none uppercase tracking-wider">{label}</div>
      <div className="pixel-display text-stardew-ink text-3xl md:text-4xl font-bold leading-tight">{value}</div>
      <div className="script-accent text-stardew-ink/70 text-xl">{note}</div>
    </div>
  </motion.div>
)

const rows = [
  {
    label: 'Aniversariante',
    value: 'Emilly',
    pixelId: 'pink_cake',
    pixelSize: 56,
    accent: '#F4A6CB',
    note: 'A diva do dia'
  },
  {
    label: 'Data do Evento',
    value: '23 / 06 / 2026',
    pixelId: 'status_wind_spring',
    pixelSize: 56,
    accent: '#7BC74D',
    note: 'Anote no diário, fazendeiro'
  },
  {
    label: 'Horário',
    value: '19h ☾',
    pixelId: 'clock',
    pixelSize: 60,
    accent: '#F2D43D',
    note: 'O sol já vai estar se pondo'
  },
  {
    label: 'Local',
    value: 'Casa da Emilly',
    pixelId: 'farmhouse',
    pixelSize: 60,
    accent: '#E58B2D',
    note: 'A fazenda te espera de portas abertas'
  }
]

export default function EventInfo() {
  return (
    <section id="evento" className="relative w-full py-20 md:py-24 overflow-hidden">
      {/* DAY BACKGROUND IMAGE */}
      <img
        src={ASSETS.bg_day}
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ imageRendering: 'pixelated' }}
      />
      {/* light overlay for legibility */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/0 via-white/10 to-white/30" />

      {/* DECORATIVE FLOATERS (todos da pasta) */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-8 left-6 z-10 drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)] hidden md:block"
      >
        <Pixel id="sunflower" size={64} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [4, -4, 4] }}
        transition={{ duration: 4.2, repeat: Infinity, delay: 0.5 }}
        className="absolute top-12 right-6 z-10 drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)] hidden md:block"
      >
        <Pixel id="fairy_rose" size={64} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-10 left-4 md:left-12 z-10 drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
      >
        <Pixel id="cow_brown" size={120} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, delay: 0.4 }}
        className="absolute bottom-10 right-4 md:right-12 z-10 drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
      >
        <Pixel id="cow_white" size={120} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 0.6 }}
        className="absolute bottom-32 left-2 z-10 hidden md:block drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
      >
        <Pixel id="chicken_blue" size={64} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: 1.0 }}
        className="absolute bottom-32 right-2 z-10 hidden md:block drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
      >
        <Pixel id="chicken_void" size={64} />
      </motion.div>

      {/* MAIN PANEL */}
      <div className="relative z-20 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-3 wood-sign rounded px-6 py-2 -rotate-1">
            <Pixel id="junimo_green" size={32} />
            <span className="pixel-display text-2xl md:text-3xl text-stardew-parchment">~ Detalhes da Festa ~</span>
            <Pixel id="junimo_yellow" size={32} />
          </div>
          <h2 className="pixel-title text-white text-3xl md:text-5xl mt-6 leading-tight">
            <span className="text-stardew-junimoYellow">Convite</span> de Aniversário
          </h2>
          <p className="script-accent text-stardew-ink text-2xl md:text-3xl mt-3 drop-shadow-[2px_2px_0_white]">
            
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-menu rounded-sm p-6 md:p-8 relative"
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between mb-6 pb-3 border-b-4 border-double border-stardew-ink/40">
            <div className="flex items-center gap-2">
              <Pixel id="dialogue_love" size={36} />
              <span className="pixel-display text-2xl">Convite #001</span>
            </div>
            <div className="flex items-center gap-1">
              <Pixel id="strawberry" size={28} />
              <Pixel id="pink_cake" size={28} />
              <Pixel id="strawberry" size={28} />
              <Pixel id="pink_cake" size={28} />
              <Pixel id="strawberry" size={28} />
              <Pixel id="pink_cake" size={28} />
            </div>
          </div>

          <div className="space-y-3">
            {rows.map((row, i) => (
              <InfoRow key={row.label} {...row} i={i} />
            ))}
          </div>

          <div className="mt-6 pt-4 border-t-4 border-double border-stardew-ink/40 flex items-center justify-between text-stardew-ink/80">
            <span className="pixel-display text-lg">Espero vocë!</span>
            <div className="flex gap-2">
              <Pixel id="cheese" size={28} />
              <Pixel id="coffee" size={28} />
             
            </div>
          </div>
        </motion.div>

        {/* Junimos abaixo do painel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-3 mt-8 flex-wrap"
        >
          {['junimo_green', 'junimo_red', 'junimo_yellow', 'junimo_orange', 'junimo_gray'].map((id, i) => (
            <motion.div
              key={id}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.15 }}
              className="drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
            >
              <Pixel id={id} size={56} />
            </motion.div>
          ))}
        </motion.div>

        {/* Flores decorativas embaixo */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex justify-center gap-3 mt-6 flex-wrap"
        >
          {['blue_jazz', 'tulip', 'summer_spangle', 'fairy_rose', 'sunflower'].map((id, i) => (
            <motion.div
              key={id}
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
              className="drop-shadow-[2px_2px_0_rgba(0,0,0,0.2)]"
              style={{ transformOrigin: 'bottom center' }}
            >
              <Pixel id={id} size={48} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
