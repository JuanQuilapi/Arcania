import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { bookPageImage } from './bookAssets'
import './arcane-book.css'

type ArcaneBookProps = ComponentPropsWithoutRef<'div'> & {
  children: ReactNode
  backgroundSrc?: string
}

export function ArcaneBook({ children, className, backgroundSrc, ...rest }: ArcaneBookProps) {
  const classes = className ? `arcane-book ${className}` : 'arcane-book'
  const imageSource = backgroundSrc ?? bookPageImage

  return (
    <div className={classes} {...rest}>
      <img
        className="arcane-book-art"
        src={imageSource}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      {children}
    </div>
  )
}
