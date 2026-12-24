import { useId, type ReactNode } from 'react'
import { lessonBookPageImage } from './bookAssets'
import './grimoire-page.css'

type GrimoirePageProps = {
  children: ReactNode
  className?: string
}

const imageWidth = 941
const imageHeight = 1671
const topHeight = 540
const bottomStart = 1090

export function GrimoirePage({ children, className }: GrimoirePageProps) {
  const patternId = `grimoire-paper-${useId().replace(/:/g, '')}`

  return (
    <div className={className ? `grimoire-page-art ${className}` : 'grimoire-page-art'}>
      <div className="grimoire-page-background" aria-hidden="true">
        <svg className="grimoire-page-top" viewBox={`0 0 ${imageWidth} ${topHeight}`} style={{ aspectRatio: `${imageWidth} / ${topHeight}` }} focusable="false">
          <image href={lessonBookPageImage} width={imageWidth} height={imageHeight} />
        </svg>
        <svg className="grimoire-page-middle" width="100%" height="100%" focusable="false">
          <defs>
            <pattern
              id={patternId}
              patternUnits="userSpaceOnUse"
              width="100%"
              height={`${((bottomStart - topHeight) / imageWidth) * 100}cqw`}
              viewBox={`0 ${topHeight} ${imageWidth} ${bottomStart - topHeight}`}
              preserveAspectRatio="none"
            >
              <image href={lessonBookPageImage} width={imageWidth} height={imageHeight} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
        <svg className="grimoire-page-bottom" viewBox={`0 ${bottomStart} ${imageWidth} ${imageHeight - bottomStart}`} style={{ aspectRatio: `${imageWidth} / ${imageHeight - bottomStart}` }} focusable="false">
          <image href={lessonBookPageImage} width={imageWidth} height={imageHeight} />
        </svg>
      </div>
      <div className="grimoire-page-content">{children}</div>
    </div>
  )
}
