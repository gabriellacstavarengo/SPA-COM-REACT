import styles from './Produtos.module.css'


function Produtos({titulo, texto,  icone }) {
    

    return (
        <div className={styles.card}>
            <div className={styles.barra} />

            <p className={styles.titulo}>{titulo}</p>

            <div className={styles.texto}>{texto}</div>

            <img src={icone} alt={titulo} className={styles.icone} />
        </div>
    )
}

export default Produtos
