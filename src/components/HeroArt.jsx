/* Har bir sahifa uchun o'ziga xos fon chizmasi (oltin chiziqli SVG).
   Rasm qo'yilsa ham chizma ustida yengil qatlam bo'lib qoladi. */

const Rays = ({ cx = 400, cy = 400, r1 = 230, r2 = 390, n = 36 }) => (
  <g className="thin">
    {Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2
      return (
        <line
          key={i}
          x1={cx + Math.cos(a) * r1}
          y1={cy + Math.sin(a) * r1}
          x2={cx + Math.cos(a) * r2}
          y2={cy + Math.sin(a) * r2}
        />
      )
    })}
  </g>
)
const Dots = ({ pts, r = 3 }) => (
  <g className="fill">
    {pts.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={r} />
    ))}
  </g>
)
const Spark = ({ x, y, s = 1 }) => (
  <path
    className="fill"
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0-14C1.5-4 4-1.5 14 0 4 1.5 1.5 4 0 14-1.5 4-4 1.5-14 0-4-1.5-1.5-4 0-14Z"
  />
)

const ART = {
  /* Maktab haqida: nur taratuvchi qalqon va daraxt */
  about: (
    <>
      <circle cx="400" cy="400" r="380" className="thin" />
      <circle cx="400" cy="400" r="300" className="thin dash" />
      <Rays />
      <path d="M400 150 560 200v170c0 120-70 190-160 230-90-40-160-110-160-230V200Z" />
      <path d="M400 560V330M400 420c-40-20-70-50-80-95M400 400c40-20 70-55 80-100M400 370c-25-15-40-40-45-70M400 360c25-18 42-42 48-72" />
      <path d="M300 520c40-18 70-18 100 0 30-18 60-18 100 0" />
      <Dots
        pts={[
          [320, 325],
          [480, 300],
          [355, 300],
          [448, 288],
          [400, 300],
        ]}
        r={5}
      />
      <Spark x={620} y={170} s={1.4} />
      <Spark x={190} y={610} />
      <Spark x={650} y={560} s={0.8} />
    </>
  ),
  /* Ta'lim: geometriya, formulalar va chizg'ich */
  edu: (
    <>
      <g className="thin">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={'v' + i} x1={80 + i * 80} y1="60" x2={80 + i * 80} y2="740" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={'h' + i} x1="60" y1={80 + i * 80} x2="740" y2={80 + i * 80} />
        ))}
      </g>
      <circle cx="400" cy="380" r="200" />
      <circle cx="400" cy="380" r="120" className="dash" />
      <path d="M260 520 400 180 560 520Z" />
      <path d="M400 180v340M260 520h300" className="dash" />
      <path d="M560 520a40 40 0 0 0-14-30" />
      <path d="M180 650 330 610l20 60-150 40Z" />
      <path d="M210 641l4 14M240 633l6 22M270 625l4 14M300 617l6 22" className="thin" />
      <path d="M600 140l40 120M600 140l-38 118M600 140v-26" />
      <circle cx="600" cy="140" r="8" />
      <g className="txt">
        <text x="120" y="190">
          π r²
        </text>
        <text x="560" y="610">
          a² + b² = c²
        </text>
        <text x="620" y="380">
          √x
        </text>
        <text x="110" y="430">
          ∑
        </text>
        <text x="470" y="140">
          ∫ f(x)dx
        </text>
        <text x="330" y="740">
          E = mc²
        </text>
      </g>
      <Dots
        pts={[
          [260, 520],
          [400, 180],
          [560, 520],
          [400, 380],
        ]}
        r={6}
      />
    </>
  ),
  /* Ustozlar: ochiq kitobdan ko'tarilayotgan bilim yulduz turkumi */
  teachers: (
    <>
      <path d="M150 600c90-40 170-40 250 10 80-50 160-50 250-10v70c-90-40-170-40-250 10-80-50-160-50-250-10Z" />
      <path d="M400 610v70" />
      <path d="M190 620c70-25 140-20 190 10M420 630c50-30 120-35 190-10" className="thin" />
      <g className="thin">
        <path d="M400 560 330 470 250 400 300 300 400 250 500 300 560 210 640 280 560 400 470 470Z" />
        <path d="M330 470 400 380 470 470M300 300 400 380 500 300M400 250v130M250 400 400 380 560 400M560 210 500 300" />
      </g>
      <Dots
        pts={[
          [400, 560],
          [330, 470],
          [250, 400],
          [300, 300],
          [400, 250],
          [500, 300],
          [560, 210],
          [640, 280],
          [560, 400],
          [470, 470],
          [400, 380],
        ]}
        r={6}
      />
      <Spark x={400} y={160} s={2} />
      <Spark x={180} y={250} s={0.9} />
      <Spark x={660} y={470} s={1.1} />
      <circle cx="400" cy="380" r="24" className="dash" />
    </>
  ),
  /* Maktab hayoti: to'garaklar belgilari */
  life: (
    <>
      {/* shaxmat oti */}
      <path d="M180 330h110l-10-30c40-20 50-70 20-110-20-28-60-40-95-30l-15-20-10 30c-25 15-40 45-35 75l35-10 20 25-30 40Z" />
      <path d="M170 350h130" />
      {/* to'p */}
      <circle cx="560" cy="210" r="80" />
      <path d="M560 165l38 28-15 45h-46l-15-45Z" />
      <path d="M560 165v-35M598 193l35-12M583 238l22 30M537 238l-22 30M522 193l-35-12" className="thin" />
      {/* nota */}
      <path d="M600 420v150M600 420l90-25v140" />
      <ellipse cx="580" cy="572" rx="26" ry="18" />
      <ellipse cx="670" cy="537" rx="26" ry="18" />
      {/* palitra */}
      <path d="M190 520c0-70 70-110 140-100 70 10 100 60 80 90-15 22-55 5-60 35-5 30 40 40 20 65-25 30-180 20-180-90Z" />
      <Dots
        pts={[
          [250, 480],
          [300, 460],
          [350, 480],
          [235, 540],
        ]}
        r={10}
      />
      {/* robot */}
      <rect x="370" y="270" width="110" height="90" rx="18" />
      <path d="M425 270v-30M410 400h30M395 360v40h60v-40" />
      <circle cx="425" cy="232" r="8" />
      <Dots
        pts={[
          [400, 310],
          [450, 310],
        ]}
        r={8}
      />
      <path d="M400 335h50" className="thin" />
      <Spark x={460} y={600} s={1.3} />
      <Spark x={700} y={330} s={0.8} />
      <Spark x={120} y={200} s={0.8} />
      <circle cx="420" cy="420" r="340" className="thin dash" />
    </>
  ),
  /* Natijalar: o'sish grafigi, medal va dafna */
  results: (
    <>
      <path d="M120 660h560M120 660V140" className="thin" />
      <g>
        {[
          [170, 560],
          [270, 500],
          [370, 430],
          [470, 340],
          [570, 250],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="60" height={660 - y} rx="10" />
        ))}
      </g>
      <path d="M150 520 270 450 370 380 470 290 610 170" className="thick" />
      <path d="M610 170h-60M610 170v60" className="thick" />
      <g transform="translate(600 470)">
        <circle r="70" />
        <circle r="50" className="dash" />
        <path d="M-40-60-70-160M40-60 70-160" />
        <path d="M0-22 7-7l16 2-12 11 3 16L0 14l-14 8 3-16-12-11 16-2Z" className="fill" />
        <path d="M-95 30c-15-40-10-80 15-110M95 30c15-40 10-80-15-110" />
        <path
          d="M-92 0c-18-5-28-18-28-32 18 0 30 12 32 28M-88-40c-16-10-22-25-18-38 16 6 24 20 22 36M92 0c18-5 28-18 28-32-18 0-30 12-32 28M88-40c16-10 22-25 18-38-16 6-24 20-22 36"
          className="thin"
        />
      </g>
      <Spark x={650} y={120} s={1.6} />
      <Spark x={200} y={180} s={0.9} />
    </>
  ),
  /* Qabul: ochiq eshik, yorug'lik va zinapoya */
  adm: (
    <>
      <path d="M260 640V330a140 140 0 0 1 280 0v310" />
      <path d="M290 640V335a110 110 0 0 1 220 0v305" className="thin" />
      <path d="M400 230v410" className="thin dash" />
      <path d="M300 640 220 720h360l-80-80" />
      <path d="M240 700h320M260 680h280M280 660h240" className="thin" />
      <Rays cx={400} cy={420} r1={160} r2={330} n={28} />
      <path d="M470 420a10 10 0 1 0 0 1" className="fill" />
      <path d="M520 130c30 0 50 20 50 50s-20 50-50 50" className="thin" />
      <path d="M150 300h40l10 20h-50ZM610 260l40-10 5 22-40 8Z" className="thin" />
      <Spark x={400} y={150} s={1.8} />
      <Spark x={170} y={460} s={0.9} />
      <Spark x={640} y={520} s={1.1} />
    </>
  ),
  /* Galereya: polaroid ramkalar va obyektiv */
  gallery: (
    <>
      <g transform="rotate(-10 300 380)">
        <rect x="160" y="230" width="260" height="300" rx="10" />
        <rect x="180" y="250" width="220" height="200" className="thin" />
        <path d="M190 430l70-80 50 50 40-35 50 65" />
        <circle cx="350" cy="290" r="18" />
      </g>
      <g transform="rotate(8 500 360)">
        <rect x="380" y="200" width="260" height="300" rx="10" />
        <rect x="400" y="220" width="220" height="200" className="thin" />
        <path d="M410 400c40-60 80-60 110-20s60 30 90-10" />
        <Dots
          pts={[
            [450, 270],
            [560, 300],
          ]}
          r={7}
        />
      </g>
      <g transform="translate(560 600)">
        <circle r="80" />
        <circle r="52" className="dash" />
        <circle r="22" className="fill-soft" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 60})`} d="M0-80 30-20" className="thin" />
        ))}
      </g>
      <Spark x={180} y={150} s={1.3} />
      <Spark x={690} y={180} s={0.9} />
      <Spark x={250} y={650} s={1} />
    </>
  ),
  /* Yangiliklar: karnay, to'lqinlar va gazeta */
  news: (
    <>
      <path d="M190 360h70l200-110v300L260 440h-70Z" />
      <path d="M230 440l20 120h50l-20-110" />
      <path
        d="M520 330c30 20 30 120 0 140M570 290c55 40 55 180 0 220M620 250c80 60 80 240 0 300"
        className="thin"
      />
      <g transform="translate(470 560) rotate(-6)">
        <rect width="250" height="170" rx="8" />
        <rect x="20" y="20" width="100" height="70" className="thin" />
        <path d="M140 30h90M140 55h90M140 80h60M20 115h210M20 140h170" className="thin" />
      </g>
      <g transform="translate(150 150)">
        <rect width="130" height="120" rx="12" />
        <path d="M0 35h130M35-12v28M95-12v28" />
        <path d="M45 70l15 15 30-30" className="thick" />
      </g>
      <Spark x={650} y={160} s={1.5} />
      <Spark x={140} y={620} s={0.9} />
    </>
  ),
  /* Aloqa: xarita yo'li, joy belgisi va qog'oz samolyot */
  contact: (
    <>
      <path d="M100 180 300 120 500 180 700 120v500l-200 60-200-60-200 60Z" className="thin" />
      <path d="M300 120v500M500 180v500" className="thin dash" />
      <path d="M160 560c80-20 120-120 220-110s110 110 200 60" className="dash thick" />
      <g transform="translate(560 420)">
        <path d="M0 110C-60 40-80 0-80-40a80 80 0 0 1 160 0c0 40-20 80-80 150Z" />
        <circle cy="-40" r="28" />
        <circle cy="-40" r="10" className="fill" />
        <ellipse cy="118" rx="50" ry="12" className="thin" />
      </g>
      <g transform="translate(240 250) rotate(-18)">
        <path d="M0 0 160 60 0 120 30 60Z" />
        <path d="M30 60h130M30 60 20 110" className="thin" />
      </g>
      <path d="M120 330c40-30 70-40 100-40" className="thin dash" />
      <Spark x={660} y={210} s={1.3} />
      <Spark x={180} y={660} s={0.9} />
    </>
  ),
}

export default function HeroArt({ name }) {
  const art = ART[name]
  if (!art) return null
  return (
    <div className="ph2-art" aria-hidden="true">
      <div className="ph2-glow" />
      <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet">
        {art}
      </svg>
    </div>
  )
}
