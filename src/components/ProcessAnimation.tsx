import { useEffect, useState } from 'react'
import discoverAnim from '../../public/animations/discover.json'
import strategyAnim from '../../public/animations/strategy.json'
import productionAnim from '../../public/animations/production.json'
import postProductionAnim from '../../public/animations/post-production.json'
import deliveryAnim from '../../public/animations/delivery.json'

interface ElementData {
  type: string
  id?: string
  cx?: number
  cy?: number
  r?: number
  x?: number
  y?: number
  width?: number
  height?: number
  rx?: number
  ry?: number
  d?: string
  x1?: number
  y1?: number
  x2?: number
  y2?: number
  points?: string
  stroke?: string
  strokeWidth?: number
  strokeDasharray?: string
  strokeDashoffset?: string
  strokeLinecap?: 'round' | 'inherit' | 'butt' | 'square' | undefined
  strokeLinejoin?: 'round' | 'inherit' | 'miter' | 'bevel' | undefined
  fill?: string
  opacity?: number
  className?: string
}

interface AnimationData {
  name: string
  viewBox: string
  elements: ElementData[]
}

const animationMap: Record<string, AnimationData> = {
  '01': discoverAnim as AnimationData,
  '02': strategyAnim as AnimationData,
  '03': productionAnim as AnimationData,
  '04': postProductionAnim as AnimationData,
  '05': deliveryAnim as AnimationData,
}

interface ProcessAnimationProps {
  stepNumber: string
  isActive: boolean
}

export default function ProcessAnimation({ stepNumber, isActive }: ProcessAnimationProps) {
  const [animData, setAnimData] = useState<AnimationData | null>(null)

  useEffect(() => {
    const data = animationMap[stepNumber]
    if (data) {
      setAnimData(data)
    }
  }, [stepNumber])

  if (!animData) return null

  return (
    <div className={`process-anim-container ${isActive ? 'active' : ''}`}>
      <svg
        viewBox={animData.viewBox}
        className="process-anim-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {animData.elements.map((el, index) => {
          const commonProps = {
            key: el.id || index,
            id: el.id,
            stroke: el.stroke,
            strokeWidth: el.strokeWidth,
            strokeDasharray: el.strokeDasharray,
            strokeDashoffset: el.strokeDashoffset,
            fill: el.fill,
            opacity: el.opacity,
            className: `${el.className || ''} ${isActive ? 'active-play' : 'inactive-pause'}`,
          }

          switch (el.type) {
            case 'circle':
              return (
                <circle
                  cx={el.cx}
                  cy={el.cy}
                  r={el.r}
                  {...commonProps}
                />
              )
            case 'rect':
              return (
                <rect
                  x={el.x}
                  y={el.y}
                  width={el.width}
                  height={el.height}
                  rx={el.rx}
                  ry={el.ry}
                  {...commonProps}
                />
              )
            case 'path':
              return (
                <path
                  d={el.d}
                  strokeLinecap={el.strokeLinecap}
                  strokeLinejoin={el.strokeLinejoin}
                  {...commonProps}
                />
              )
            case 'line':
              return (
                <line
                  x1={el.x1}
                  y1={el.y1}
                  x2={el.x2}
                  y2={el.y2}
                  {...commonProps}
                />
              )
            case 'polygon':
              return (
                <polygon
                  points={el.points}
                  {...commonProps}
                />
              )
            default:
              return null
          }
        })}
      </svg>
    </div>
  )
}
