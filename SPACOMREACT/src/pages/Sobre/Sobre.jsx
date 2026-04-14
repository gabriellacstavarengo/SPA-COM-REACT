import styles from '../Sobre/Sobre.module.css'
import Cards from '../../components/Cards/Cards'  

const cards = [
  { id: 1,titulo: 'Missão', texto: 'Democratizar a moda consciente, mostrando que elegância e sustentabilidade podem caminhar juntas sem que uma precise anular a outra, e que escolher roupas éticas não é um privilégio para poucos, mas um direito para todos.\n Criar peças que resolvem problemas reais do dia a dia: tecidos que respiram com a pele, modelagens que servem em corpos reais (do PP ao GG), cores que combinam entre si e cortes que funcionam tanto no escritório quanto no fim de semana. \n Fazer com que abrir o armário de manhã deixe de ser um dilema e se torne um prazer, porque cada peça da Lis Blanc foi pensada para ser aquela velha amiga que você sempre quer por perto.'},
  { id: 2,titulo: 'Visão', texto: 'Ser reconhecida até 2030 como uma das marcas que lideram a moda atemporal e sustentável na América Latina, não pelo tamanho da sua produção, mas pela profundidade do seu impacto social e ambiental. \n Inspirar outras empresas a repensarem seus processos produtivos e incentivar consumidores a valorizarem qualidade acima de quantidade, mostrando que comprar menos e melhor é um gesto de inteligência, não de sacrifício.'},
  { id: 3,titulo: 'Valores', texto: ' Leveza com sustância: usamos tecidos naturais e certificados como linho, algodão orgânico e viscose sustentável, mas não nos escondemos atrás de discursos ecológicos vazios, publicamos de onde vem cada matéria-prima e qual foi seu impacto real. \n Corpos reais, sem filtro: nossas modelagens são testadas em pessoas comuns de diferentes idades, tamanhos e biotipos, e cada peça passa por pelo menos três provas de caimento antes de ir para a produção, porque uma roupa que não serve bem em corpos reais não serve para ninguém. \n Cuidado em cada costura: nossas costureiras têm jornada digna, piso salarial, vale-refeição, transporte e ar-condicionado no ateliê, porque uma roupa bonita feita por mãos cansadas e desrespeitadas perde toda a sua beleza, e nós não abrimos mão de nenhuma das duas coisas. '},
]
function Sobre () {
    return (
        <>
                <section className= {`page ${styles.homePage}`}>
            <h2 className={styles.title}> História </h2>
            <p>
                A Lis Blanc nasceu de uma conversa sincera entre duas amigas que, cansadas de abrir um armário cheio de roupas e sentir que nada ali realmente as vestia, decidiram criar aquilo que não encontravam no mercado: peças que unissem conforto, elegância e propósito sem precisar gritar por atenção. O nome veio do lírio branco, uma flor que não disputa holofotes, mas que silenciosamente rouba todos os olhares pela sua pureza e leveza, exatamente como queremos que nossas roupas sejam: complementos que acolhem e realçam a beleza de quem as veste, sem jamais competir com ela. <br/>  <br/> Nosso ateliê fica em São Paulo, onde produzimos devagar, em pequena escala, escolhendo cada fio de algodão orgânico, cada botão de madre-pérola e cada acabamento com o cuidado de quem sabe que uma peça bem-feita pode acompanhar uma vida inteira, e não apenas uma estação. Acreditamos que moda consciente não precisa ser sinônimo de roupa cinza e sem graça, nem de preços inacessíveis, queremos provar que é possível vestir-se com beleza todos os dias, respeitar o planeta e ainda assim pagar um preço justo por algo que realmente dura.
            </p>

        
        </section>

        <div className={`cards ${styles.cards}`}>
        {cards.map((card) => (
            <Cards key={card.id} titulo={card.titulo} texto={card.texto} />
        ))}
        </div>


        </>
    )
}

export default Sobre