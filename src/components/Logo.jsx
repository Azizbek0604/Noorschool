import shield from '../assets/shield.webp'

/** Noor School logosi: qalqon (rasm) + "NOOR SCHOOL" yozuvi (rangi o'zgaradi). */
export default function Logo({ word = 'currentColor', height = 46, className = '', ...p }) {
  return (
    <span className={`logo-mark ${className}`} style={{ height }} {...p}>
      <img src={shield} alt="" width={218} height={250} draggable="false" />
      <svg viewBox="0 0 190 84" aria-hidden="true">
        <text
          x="0"
          y="38"
          fill={word}
          fontFamily="Helvetica Neue, Arial, sans-serif"
          fontWeight="700"
          fontSize="42"
          letterSpacing="0.5"
        >
          NOOR
        </text>
        <text
          x="0"
          y="80"
          fill={word}
          fontFamily="Helvetica Neue, Arial, sans-serif"
          fontWeight="700"
          fontSize="42"
          letterSpacing="0.5"
        >
          SCHOOL
        </text>
      </svg>
    </span>
  )
}
