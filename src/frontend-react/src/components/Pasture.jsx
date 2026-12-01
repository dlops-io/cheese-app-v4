// The animals behind the cheese, grazing on the hills above the footer. Decoration only: screen
// readers skip it. The drawings are in public/images/animals/.
export default function Pasture() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-36 overflow-hidden md:h-48">
      <svg className="absolute inset-0 size-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path
          d="M0 118 C200 70 380 92 560 112 C760 134 940 72 1200 98 L1200 200 L0 200 Z"
          className="fill-panel"
        />
        <path
          d="M0 162 C240 132 420 152 640 148 C860 144 1000 122 1200 140 L1200 200 L0 200 Z"
          className="fill-card"
        />
      </svg>
      <img
        src="/images/animals/cow.svg"
        alt=""
        className="absolute bottom-3 left-[6%] w-32 md:left-[12%] md:w-44"
      />
      <img
        src="/images/animals/sheep.svg"
        alt=""
        className="absolute bottom-7 left-[40%] w-24 md:left-[44%] md:w-32"
      />
      <img
        src="/images/animals/goat.svg"
        alt=""
        className="absolute right-[5%] bottom-12 w-24 md:right-[12%] md:bottom-16 md:w-36"
      />
    </div>
  )
}
