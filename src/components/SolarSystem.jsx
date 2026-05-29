import styles from './SolarSystem.module.css'

export default function SolarSystem() {
  return (
    <main className={styles.page}>
      <h1>Solar System</h1>
      <p>
        Our solar system consists of the Sun and everything gravitationally
        bound to it — eight planets, dwarf planets, moons, asteroids, comets,
        and vast amounts of interplanetary dust and gas.
      </p>
      <p>
        The four inner rocky planets (Mercury, Venus, Earth, Mars) are separated
        from the four outer gas and ice giants (Jupiter, Saturn, Uranus, Neptune)
        by the asteroid belt. Beyond Neptune lies the Kuiper Belt and the distant
        Oort Cloud.
      </p>
    </main>
  )
}
