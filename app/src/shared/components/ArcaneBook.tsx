import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { bookPageImage } from './bookAssets'
import './arcane-book.css'

type ArcaneBookProps = ComponentPropsWithoutRef<'div'> & {
  children: ReactNode
}

export function ArcaneBook({ children, className, ...rest }: ArcaneBookProps) {
  const classes = className ? `arcane-book ${className}` : 'arcane-book'

  return (
    <div className={classes} {...rest}>
      <img
        className="arcane-book-art"
        src={bookPageImage}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      {children}
    </div>
  )
}
