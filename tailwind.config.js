/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        stardew: {
          sky: '#87CEEB',
          skyDeep: '#5BA8D6',
          grass: '#7CBB3A',
          grassDeep: '#4F8C28',
          grassDark: '#346618',
          dirt: '#8B5A2B',
          dirtLight: '#B47A4A',
          wood: '#8B5A3C',
          woodLight: '#C99563',
          woodDark: '#5A371F',
          parchment: '#F5E6C8',
          parchmentDark: '#E3CC9E',
          ink: '#3D2817',
          gold: '#F2C94C',
          goldDeep: '#C99216',
          strawberry: '#E84A4A',
          strawberryDeep: '#A82828',
          pumpkin: '#E58B2D',
          blueberry: '#5B6BD8',
          junimo: '#7BC74D',
          junimoDeep: '#4A8E26',
          junimoPink: '#E899C1',
          junimoBlue: '#6FA8DC',
          junimoYellow: '#F5D947',
          junimoRed: '#D85656',
          junimoPurple: '#A77EBF',
          slime: '#7AD8C6',
          slimeBlue: '#5288D8',
          firefly: '#FFE873',
          night: '#0E1B3A',
          nightDeep: '#070D24',
          dusk: '#3D2A6E',
          duskRose: '#E8A0B8',
          moon: '#FFF8C4',
          star: '#FFFCE3',
          fire: '#FF7733',
          fireDeep: '#C7421F',
          ember: '#FFB347',
          honey: '#E8A93A',
          flower: {
            pink: '#F4A6CB',
            red: '#E04050',
            yellow: '#F2D43D',
            purple: '#9F7AD0',
            blue: '#6896E4',
            white: '#FFF5E1'
          }
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        display: ['"VT323"', 'monospace'],
        body: ['"Quicksand"', 'sans-serif'],
        script: ['"Caveat"', 'cursive']
      },
      boxShadow: {
        pixel: '4px 4px 0 0 rgba(0,0,0,0.35)',
        pixelLg: '6px 6px 0 0 rgba(0,0,0,0.35)',
        pixelSm: '2px 2px 0 0 rgba(0,0,0,0.35)',
        inset: 'inset 0 0 0 4px rgba(0,0,0,0.15)',
        glow: '0 0 24px rgba(245, 217, 71, 0.65)',
        glowPink: '0 0 24px rgba(232, 153, 193, 0.7)',
        glowGreen: '0 0 28px rgba(123, 199, 77, 0.7)',
        glowMoon: '0 0 80px rgba(255, 248, 196, 0.65)',
        wood: '0 6px 0 0 #5A371F, 0 8px 18px rgba(0,0,0,0.3)',
        parchment: '0 8px 0 0 #B47A4A, 0 12px 24px rgba(0,0,0,0.35)'
      },
      keyframes: {
        floatSlow: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        bobble: {
          '0%,100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-6px) scale(1.04)' }
        },
        jumpSlime: {
          '0%,100%': { transform: 'translateY(0) scaleX(1) scaleY(1)' },
          '15%': { transform: 'translateY(0) scaleX(1.2) scaleY(0.8)' },
          '50%': { transform: 'translateY(-22px) scaleX(0.9) scaleY(1.1)' },
          '85%': { transform: 'translateY(0) scaleX(1.15) scaleY(0.85)' }
        },
        sway: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' }
        },
        swayFast: {
          '0%,100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(6deg)' }
        },
        drift: {
          '0%': { transform: 'translateX(-10vw)' },
          '100%': { transform: 'translateX(110vw)' }
        },
        driftReverse: {
          '0%': { transform: 'translateX(110vw)' },
          '100%': { transform: 'translateX(-10vw)' }
        },
        twinkle: {
          '0%,100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.3)' }
        },
        flicker: {
          '0%,100%': { opacity: '1', transform: 'scaleY(1)' },
          '25%': { opacity: '0.85', transform: 'scaleY(1.05)' },
          '50%': { opacity: '0.95', transform: 'scaleY(0.95)' },
          '75%': { opacity: '0.9', transform: 'scaleY(1.03)' }
        },
        glowPulse: {
          '0%,100%': { filter: 'drop-shadow(0 0 6px rgba(255,232,115,0.7))' },
          '50%': { filter: 'drop-shadow(0 0 22px rgba(255,232,115,1))' }
        },
        peck: {
          '0%,40%,100%': { transform: 'rotate(0deg)' },
          '50%,90%': { transform: 'rotate(-25deg)' }
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' }
        },
        risefall: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { transform: 'translateY(-200px)', opacity: '0' }
        },
        leaf: {
          '0%': { transform: 'translate(0,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translate(-60px,90vh) rotate(720deg)', opacity: '0' }
        },
        butterfly: {
          '0%': { transform: 'translate(0,0) rotate(-5deg)' },
          '25%': { transform: 'translate(20vw,-30px) rotate(8deg)' },
          '50%': { transform: 'translate(40vw,10px) rotate(-8deg)' },
          '75%': { transform: 'translate(60vw,-20px) rotate(8deg)' },
          '100%': { transform: 'translate(110vw,0) rotate(-5deg)' }
        },
        flap: {
          '0%,100%': { transform: 'scaleX(1)' },
          '50%': { transform: 'scaleX(0.55)' }
        },
        firefly: {
          '0%,100%': { transform: 'translate(0,0)', opacity: '0.4' },
          '25%': { transform: 'translate(20px,-25px)', opacity: '1' },
          '50%': { transform: 'translate(-15px,-10px)', opacity: '0.6' },
          '75%': { transform: 'translate(10px,15px)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        gradient: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        cowHead: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-2px) rotate(-3deg)' }
        },
        appearJunimo: {
          '0%,100%': { transform: 'translateY(20px) scale(0.4)', opacity: '0' },
          '10%,90%': { transform: 'translateY(0) scale(1)', opacity: '1' }
        },
        bird: {
          '0%': { transform: 'translate(-5vw, 0)' },
          '100%': { transform: 'translate(110vw, -40px)' }
        },
        pop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '60%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      animation: {
        floatSlow: 'floatSlow 5s ease-in-out infinite',
        bobble: 'bobble 2.4s ease-in-out infinite',
        jumpSlime: 'jumpSlime 2s ease-in-out infinite',
        sway: 'sway 3s ease-in-out infinite',
        swayFast: 'swayFast 1.6s ease-in-out infinite',
        twinkle: 'twinkle 2.4s ease-in-out infinite',
        flicker: 'flicker 0.35s ease-in-out infinite',
        glowPulse: 'glowPulse 2.2s ease-in-out infinite',
        peck: 'peck 2.4s ease-in-out infinite',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
        cowHead: 'cowHead 3.2s ease-in-out infinite',
        flap: 'flap 0.25s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        gradient: 'gradient 8s ease infinite',
        pop: 'pop 0.4s ease-out forwards'
      }
    }
  },
  plugins: []
}
