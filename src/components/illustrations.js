export function heroIllustration() {
  return `
    <svg viewBox="0 0 340 300" role="img" aria-label="Иллюстрация светлой аккуратной комнаты">
      <defs>
        <linearGradient id="room-wall" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8fffc"/><stop offset="1" stop-color="#cdeee2"/></linearGradient>
        <linearGradient id="room-floor" x1="0" x2="1"><stop stop-color="#d7e8df"/><stop offset="1" stop-color="#b7d7ca"/></linearGradient>
      </defs>
      <path d="M0 0h340v215H0z" fill="url(#room-wall)"/><path d="M0 215 340 180v120H0z" fill="url(#room-floor)"/>
      <path d="M30 30h110v130H30z" fill="#d7f0e8" stroke="#98cfc0" stroke-width="5"/><path d="M85 30v130M30 95h110" stroke="#a9d9cb" stroke-width="4"/>
      <path d="M210 55h75v125h-75z" fill="#f5fbf7"/><path d="M220 65h55v95h-55z" fill="#b9e5d5"/>
      <path d="M195 180h110v19H195z" fill="#8bc7b2"/><path d="M202 199h96v49h-96z" fill="#6caf98"/><path d="M185 178h135v15H185z" fill="#8dcab6"/>
      <path d="M195 193h15v60h-15zM295 193h15v60h-15z" fill="#5c9b86"/><path d="M45 210h84v54H45z" fill="#f7ffff"/>
      <path d="M38 207h98v12H38z" fill="#8fcab8"/><path d="M55 225h64v39H55z" fill="#c3e7dc"/>
      <path d="M160 215c-10-26 6-40 20-41 14 1 26 15 20 41" fill="#5d9e84"/><path d="M171 207c-2-17 4-31 10-36 8 9 12 22 8 36" fill="#77b89b"/>
      <path d="M164 213h37v42h-37z" fill="#d8eee4"/><circle cx="278" cy="38" r="15" fill="#fff" opacity=".8"/>
      <path d="m278 25 3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10Z" fill="#e9bd59"/>
    </svg>`;
}

export function beforeAfterIllustration(clean = false) {
  const wall = clean ? '#dff5ed' : '#c9d0c9';
  const floor = clean ? '#c5e3d5' : '#9a9e91';
  return `
    <svg viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="900" height="360" fill="${wall}"/><path d="M0 360 900 320v180H0z" fill="${floor}"/>
      <rect x="80" y="70" width="245" height="220" rx="9" fill="#eaf7f4" stroke="#8ebbad" stroke-width="12"/>
      <path d="M202 70v220M80 180h245" stroke="#9bc7b8" stroke-width="8"/>
      <rect x="495" y="205" width="290" height="34" rx="12" fill="#79aa96"/><rect x="520" y="239" width="245" height="100" rx="8" fill="#91bea9"/>
      <rect x="505" y="190" width="270" height="25" rx="10" fill="#b9d8c9"/><rect x="575" y="125" width="90" height="65" rx="8" fill="#d5e9df"/>
      <path d="M590 145q30-30 60 0" fill="none" stroke="#fff" stroke-width="9" opacity=".7"/><path d="M80 360h745" stroke="#91b5a5" stroke-width="5"/>
      ${clean ? '' : `<g fill="#777d70" opacity=".65"><circle cx="120" cy="330" r="12"/><circle cx="175" cy="315" r="8"/><circle cx="395" cy="380" r="15"/><circle cx="455" cy="345" r="10"/><circle cx="730" cy="385" r="13"/><path d="m355 260 20 10-14 14-21-9Z"/><path d="m245 390 22 5-9 13-23-6Z"/></g>`}
      <g fill="#fff" opacity="${clean ? '.9' : '.3'}"><path d="m395 80 7 19 19 7-19 7-7 19-7-19-19-7 19-7 7-19Z"/><path d="m820 70 4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z"/></g>
    </svg>`;
}

export function teamAvatar(initial) {
  return `
    <svg viewBox="0 0 100 100" role="img" aria-label="Иллюстрация сотрудника">
      <circle cx="50" cy="50" r="50" fill="#ccecdf"/><path d="M20 100c3-22 14-33 30-33s27 11 30 33" fill="#4d9a82"/>
      <circle cx="50" cy="39" r="19" fill="#f1c9a7"/><path d="M30 39c0-20 11-29 23-27 13 1 20 12 17 28-7-3-12-11-14-15-5 8-15 13-26 14Z" fill="#435b4e"/>
      <circle cx="43" cy="40" r="2" fill="#34443d"/><circle cx="57" cy="40" r="2" fill="#34443d"/>
      <path d="M45 49q5 4 10 0" fill="none" stroke="#a96c5b" stroke-width="1.5" stroke-linecap="round"/>
      <text x="50" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="white">${initial}</text>
    </svg>`;
}
