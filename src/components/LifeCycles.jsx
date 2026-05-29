import styles from './LifeCycles.module.css'

export default function LifeCycles() {
  return (
    <main className={styles.page}>
      <h1>Life Cycles of Stars</h1>
      <p>
        Stars are born in nebulae — vast clouds of gas and dust. Gravity
        pulls the material together until nuclear fusion ignites, marking the
        birth of a new star on the main sequence.
      </p>
      <p>
        A star's fate depends on its mass. Low-mass stars like our Sun become
        red giants, then shed their outer layers as planetary nebulae, leaving
        behind a white dwarf. Massive stars end their lives in spectacular
        supernova explosions, becoming neutron stars or black holes.
      </p>
    </main>
  )
}
