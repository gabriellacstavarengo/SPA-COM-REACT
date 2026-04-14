import styles from '../Contato/Contato.module.css'
import Cards from '../../components/Cards/Cards'


const cards = [
  { id: 1,titulo: '', texto: ` E-mail: lisblanc@gmail.com \n WhatsApp: (11) 98765-4343 \n Instagram: @lisblanc \n Endereço (showroom/retirada): \n Rua das Acácias, 234 – Pinheiros, São Paulo – SP (aberto por agendamento)`},
]
function Contato() {
    return (
        <>
                <section className= {`page ${styles.contatoPage}`}>
            <h2 className={styles.title}>Contato</h2>
        

        </section>

        <div className={`cards ${styles.section}`}>
        {cards.map((card) => (
            <Cards key={card.id} titulo={card.titulo} texto={card.texto} />
        ))}
        </div>


        </>
    )
}

export default Contato