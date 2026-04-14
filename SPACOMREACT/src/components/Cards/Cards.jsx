import styles from './Cards.module.css'


function Card ({titulo, texto,   }) {
    

    return (
        <div className={styles.card}>
            <div className={styles.barra} />

            <p className={styles.titulo}>{titulo}</p>

            <div className={styles.texto}>{texto}</div>

            {/* <img src={icone} alt={titulo} className={styles.icone} /> */}
        </div>
    )
}

export default Card
