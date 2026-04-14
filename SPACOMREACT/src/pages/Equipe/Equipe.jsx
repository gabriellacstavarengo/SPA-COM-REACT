import styles from './Equipe.module.css'
import Cards from '../../components/Cards/Cards'

const cards = [
  { id: 1,titulo: 'Gabriella Stavarengo', texto: 'Fundadora e CEO da Lis Blanc'},
 
]
function Equipe () {
    return (
        <>
                <section className= {`page ${styles.equipePage}`}>
            <h2 className={styles.title}>Equipe</h2>
            <p>
                
            </p>

        
        </section>

        <div className={`cards ${styles.section}`}>
        {cards.map((card) => (
            <Cards key={card.id} titulo={card.titulo} texto={card.texto} />
        ))}
        </div>


        </>
    )
}

export default Equipe