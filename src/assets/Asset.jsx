import React, { useState } from 'react'
import { ASSETS } from './assets'

/**
 * <Asset id="strawberry" size={48} fallback={<Strawberry size={48} />} />
 *
 * Tenta carregar /public/assets/.../{id}.png.
 * Se o arquivo não existir (404 / erro de load), renderiza o fallback (sprite SVG).
 *
 * Props:
 *  - id: chave em ASSETS (ex.: "strawberry", "junimo_pink")
 *  - size: largura/altura em px (a imagem é exibida nesse tamanho com pixelated)
 *  - fallback: o que renderizar se a imagem não existir
 *  - className, style: encaminhados pro container
 *  - alt: texto alternativo
 */
export default function Asset({
  id,
  size = 48,
  fallback = null,
  className = '',
  style = {},
  alt = ''
}) {
  const src = ASSETS[id]
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <span
        className={className}
        style={{
          display: 'inline-flex',
          width: size,
          height: size,
          alignItems: 'center',
          justifyContent: 'center',
          ...style
        }}
      >
        {fallback}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt={alt || id}
      onError={() => setFailed(true)}
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        imageRendering: 'pixelated',
        ...style
      }}
      draggable={false}
    />
  )
}
