import React from 'react'
import Asset from './Asset'

/**
 * <Pixel id="strawberry" size={48} />
 *
 * Atalho que carrega a imagem de src/assets/ via assets.js.
 * Sem fallback — se a imagem não existir, nada é mostrado.
 */
export default function Pixel({ id, size = 48, className = '', style = {}, alt = '' }) {
  return (
    <Asset
      id={id}
      size={size}
      className={className}
      style={style}
      alt={alt}
      fallback={null}
    />
  )
}
