import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Pixel from '../assets/Pixel'
import { ASSETS } from '../assets/assets'

const characters = [
  { id: 'abigail', name: 'Abigail', desc: 'Roxa, flautista e aventureira.', color: '#A77EBF' },
  { id: 'sebastian', name: 'Sebastian', desc: 'Misterioso e fã de moto.', color: '#5C4A8F' },
  { id: 'penny', name: 'Penny', desc: 'Doce, ruiva e leitora nata.', color: '#E08F50' },
  { id: 'leah', name: 'Leah', desc: 'Escultora da floresta.', color: '#C7421F' },
  { id: 'emily', name: 'Emily', desc: 'Estilosa e cheia de cor.', color: '#6FA8DC' },
  { id: 'haley', name: 'Haley', desc: 'Loira, fotógrafa, fashion.', color: '#F5D947' },
  { id: 'maru', name: 'Maru', desc: 'Engenheira e curiosa.', color: '#7BC74D' },
  { id: 'alex', name: 'Alex', desc: 'Atleta com coração mole.', color: '#5288D8' },
  { id: 'elliott', name: 'Elliott', desc: 'Poeta cabeludo do mar.', color: '#9F5C2A' },
  { id: 'harvey', name: 'Harvey', desc: 'Doutor zeloso da cidade.', color: '#D85656' },
  { id: 'sam', name: 'Sam', desc: 'Skatista roqueirinho.', color: '#F2D43D' },
  { id: 'shane', name: 'Shane', desc: 'Amigão das galinhas azuis.', color: '#3D6FC0' },
  { id: 'junina', name: 'Festa Junina', desc: 'Arraiá! Chapéu de palha, xadrez e calça remendada.', color: '#E04050', isJunina: true }
]

function CharacterCard({ ch, active, onClick }) {
  return (
    <motion.button
      whileHover={{ y: -6, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`relative aspect-[3/4] rounded-sm border-4 flex flex-col items-center justify-center p-2 transition-all ${
        active
          ? 'border-stardew-junimoYellow bg-stardew-parchment shadow-glow'
          : 'border-stardew-ink/70 bg-stardew-parchment/85 hover:bg-stardew-parchment'
      }`}
      style={{
        boxShadow: active
          ? '0 0 0 4px #C99216, 0 0 32px rgba(245,217,71,0.7), 6px 6px 0 0 rgba(0,0,0,0.4)'
          : 'inset 0 0 0 2px rgba(255,255,255,0.5), 4px 4px 0 0 rgba(0,0,0,0.35)'
      }}
    >
      {active && (
        <motion.div
          layoutId="selected-ring"
          className="absolute inset-0 border-4 border-stardew-junimoYellow pointer-events-none"
        />
      )}
      <div
        className="w-full flex-1 flex items-center justify-center rounded-sm"
        style={{
          background: `linear-gradient(180deg, ${ch.color}33 0%, transparent 100%)`,
          imageRendering: 'pixelated'
        }}
      >
        {ch.isJunina ? (
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Pixel id="cowboy_hat" size={84} />
          </motion.div>
        ) : (
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Pixel id={ch.id} size={104} />
          </motion.div>
        )}
      </div>
      <div className="mt-1 w-full text-center">
        <div
          className="pixel-display text-stardew-ink text-lg md:text-xl leading-tight px-1 py-0.5 inline-block border-2"
          style={{
            background: active ? ch.color : 'transparent',
            borderColor: active ? '#3D2817' : 'transparent',
            color: active && !ch.isJunina ? '#3D2817' : '#3D2817'
          }}
        >
          {ch.name}
        </div>
      </div>
      {active && (
        <div className="absolute -top-3 -right-3">
          <Pixel id="dialogue_love" size={32} className="drop-shadow-[3px_3px_0_rgba(0,0,0,0.4)]" />
        </div>
      )}
    </motion.button>
  )
}

export default function Characters() {
  const [selectedId, setSelectedId] = useState('abigail')
  const selected = characters.find(c => c.id === selectedId)

  return (
    <section id="personagens" className="relative w-full py-20 md:py-24 overflow-hidden">
      {/* NIGHT BACKGROUND */}
      <img
        src={ASSETS.bg_night}
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ imageRendering: 'pixelated' }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />

      {/* Floating sleeping junimos */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-10 left-6 z-10 drop-shadow-[3px_3px_0_rgba(0,0,0,0.5)] hidden md:block"
      >
        <Pixel id="junimo_green" size={60} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, delay: 0.6 }}
        className="absolute top-12 right-6 z-10 drop-shadow-[3px_3px_0_rgba(0,0,0,0.5)] hidden md:block"
      >
        <Pixel id="junimo_yellow" size={60} />
      </motion.div>

      <div className="relative z-20 max-w-6xl mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-3 wood-sign rounded px-6 py-2 rotate-1">
            <Pixel id="cowboy_hat" size={36} />
            <span className="pixel-display text-2xl md:text-3xl text-stardew-parchment">~ Dress Code ~</span>
            <Pixel id="galaxy_sword" size={32} />
          </div>
          <h2 className="pixel-title text-white text-3xl md:text-5xl mt-6 leading-tight">
            Escolha seu <span className="text-stardew-junimoYellow">personagem!</span>
          </h2>
          <p className="script-accent text-white text-2xl md:text-3xl mt-3 drop-shadow-[3px_3px_0_#3D2817] max-w-3xl mx-auto leading-snug">
            Venha vestido como seu personagem favorito de Stardew Valley<br />
            <span className="text-stardew-junimoYellow">ou</span> com traje típico de festa junina!
          </p>
        </motion.div>

        {/* SELECTED PREVIEW */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-menu p-6 sticky top-4 self-start"
          >
            <div className="pixel-display text-stardew-ink/60 text-lg uppercase tracking-wider mb-2">Personagem escolhido</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ scale: 0.85, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                <div
                  className="w-full aspect-square rounded-sm border-4 border-stardew-ink flex items-center justify-center p-4 mb-3"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${selected.color}55 0%, ${selected.color}11 60%, transparent 100%)`,
                    boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.4)'
                  }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {selected.isJunina ? (
                      <Pixel id="cowboy_hat" size={180} />
                    ) : (
                      <Pixel id={selected.id} size={200} />
                    )}
                  </motion.div>
                </div>
                <div className="pixel-display text-stardew-ink text-3xl md:text-4xl text-center">
                  {selected.name}
                </div>
                <p className="script-accent text-stardew-ink/80 text-2xl text-center mt-1 leading-tight">
                  {selected.desc}
                </p>
                <div className="flex gap-1 mt-3">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Pixel key={i} id="dialogue_love" size={18} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* GRID */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-3 md:grid-cols-4 gap-3 md:gap-4"
          >
            {characters.map((ch, i) => (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                <CharacterCard
                  ch={ch}
                  active={selectedId === ch.id}
                  onClick={() => setSelectedId(ch.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* TIP CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pixel-card p-4 md:p-6 mt-10 flex items-start gap-4"
        >
          <Pixel id="red_mushroom" size={48} className="flex-shrink-0" />
          <div className="flex-1">
            <p className="pixel-display text-stardew-ink text-xl md:text-2xl leading-snug">
              <span className="text-stardew-strawberryDeep">DICA:</span> Sem fantasia? Tudo certo —
              venha confortável, com cor e disposição pra dançar quadrilha!
            </p>
          </div>
          <Pixel id="cowboy_hat" size={48} className="flex-shrink-0" />
        </motion.div>

        {/* FINAL MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16 md:mt-24"
        >
          <div className="flex justify-center mb-4">
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Pixel id="dialogue_love" size={80} />
            </motion.div>
          </div>
          <h3 className="pixel-title text-white text-2xl md:text-4xl leading-tight">
            Mal posso esperar para<br />
            <span className="text-stardew-junimoYellow">comemorar com você!</span>
          </h3>
          <p className="script-accent text-white text-3xl md:text-5xl mt-4 drop-shadow-[3px_3px_0_#3D2817]">
            Com carinho, <span className="text-stardew-junimoPink">— Emilly</span>
          </p>

          <div className="mt-8 inline-flex flex-col items-center gap-3">
            <div className="wood-sign px-5 py-2 rounded -rotate-1">
              <span className="pixel-display text-xl text-stardew-parchment">23 . 06 . 2026 ─ 19h ─ Casa da Emilly</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              {['junimo_green', 'junimo_red', 'junimo_yellow', 'junimo_orange', 'junimo_gray'].map((id, i) => (
                <motion.div
                  key={id}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.15 }}
                  className="drop-shadow-[3px_3px_0_rgba(0,0,0,0.4)]"
                >
                  <Pixel id={id} size={44} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
