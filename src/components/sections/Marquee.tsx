const ITEMS = [
  'FLUTTER',
  'DART',
  'ANDROID TV',
  'RIVERPOD',
  'RUST FFI',
  'BLOC',
  'OFFLINE-FIRST',
  'FIREBASE',
  'OPEN SOURCE',
  'MATERIAL 3',
]

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((dup) => (
          <div className="marquee__group" key={dup}>
            {ITEMS.map((item) => (
              <span className="marquee__item" key={`${dup}-${item}`}>
                {item}
                <em className="marquee__star">✦</em>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
