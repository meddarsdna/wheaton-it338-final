import styles from './SpaceExploration.module.css'

export default function SpaceExploration() {
  return (
    <main className={styles.page}>
      <h1>Space Exploration</h1>
      <p>
        Humanity's journey into space began with Sputnik in 1957 and accelerated
        through the Apollo Moon landings of 1969–1972. Robotic probes have since
        visited every planet in the solar system.
      </p>
      <p>
        Today, the International Space Station hosts continuous human presence in
        orbit, while rovers explore Mars and telescopes like James Webb peer back
        nearly to the dawn of the universe. Commercial spaceflight is opening a
        new era of access to orbit and beyond.
      </p>
    </main>
  )
}
