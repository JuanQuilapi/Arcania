type ProgressBarProps = {
  current: number
  total: number
  percent: number
}

export function ProgressBar({ current, total, percent }: ProgressBarProps) {
  return (
    <>
      <div className="progress-row">
        <span>PREGUNTA {current} DE {total}</span>
        <span>{percent}%</span>
      </div>
      <div className="progress-track" aria-label={`Pregunta ${current} de ${total}`}>
        <span style={{ width: `${percent}%` }} />
      </div>
    </>
  )
}
