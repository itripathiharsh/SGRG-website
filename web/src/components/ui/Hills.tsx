/** Layered hill silhouettes along the bottom of a section. */
export function Hills() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1600 260"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[220px] w-full"
    >
      <path
        fill="#c9ccdb"
        opacity="0.6"
        d="M0 120 C90 96 150 70 250 92 C340 112 410 78 520 96 C640 116 700 140 820 122 C950 102 1040 60 1150 78 C1260 96 1340 30 1440 44 C1510 54 1560 34 1600 28 V260 H0 Z"
      />
      <path
        fill="#9ea6bd"
        opacity="0.55"
        d="M0 170 C110 140 190 150 300 166 C430 184 520 152 650 170 C790 190 900 168 1010 150 C1130 130 1220 144 1330 118 C1440 92 1530 112 1600 88 V260 H0 Z"
      />
      <path
        fill="#5d6883"
        opacity="0.55"
        d="M0 214 C140 186 260 206 400 216 C560 228 700 200 860 214 C1020 228 1150 190 1300 184 C1430 178 1520 166 1600 150 V260 H0 Z"
      />
    </svg>
  );
}
