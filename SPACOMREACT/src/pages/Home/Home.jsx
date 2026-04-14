import styles from './Home.module.css'
import Cards from '../../components/Cards/Cards'


const cards = [
  { id: 1,titulo: 'Matéria-Prima', texto: 'Cada peça Lis Blanc é confeccionada com matérias-primas vindas da natureza. Trabalhamos exclusivamente com algodão orgânico (sem agrotóxicos), linho europeu e viscose de fonte sustentável. Esses tecidos permitem que sua pele respire mesmo nos dias mais quentes, reduzem a transpiração e oferecem toque macio contra o corpo. Além disso, são biodegradáveis e demandam menos água na produção. Ao escolher nossos tecidos, você sente o frescor da natureza e contribui para uma indústria têxtil mais limpa.'},
  { id: 2,titulo: 'Modelagens', texto: 'As modelagens da Lis Blanc são pensadas para atravessar anos sem perder a elegância. Silhuetas retas, levemente amplas ou estruturadas na medida certa, todas testadas em diferentes biótipos. Nossas roupas funcionam em diversas ocasiões: um vestido que vai do escritório ao jantar, uma camisa que combina com calça, saia ou shorts.'},
  { id: 3,titulo: 'Acabamento', texto: ' Cada costura, cada botão e cada acabamento são feitos aqui mesmo, em nosso ateliê na cidade de São Paulo. Trabalhamos com produção sob demanda e pequenas tiragens, nada de estoques enormes que terminam em liquidação. Isso nos permite controlar a qualidade do início ao fim: revisamos peça por peça, usamos linha de algodão, etiquetas de papel reciclado e embalagens sem plástico.'},
]
function Home () {
    return (
        <>
                <section className= {`page ${styles.homePage}`}>
            <h2 className={styles.title}></h2>
            <p>
                A Lis Blanc é uma marca que se dedica a criar peças que combinam conforto e estilo. Nossa missão é oferecer roupas que sejam funcionais e elegantes, adaptando-se a diferentes estilos de vida e preferências.
            </p>

        
        </section>

        <div className={`cards ${styles.card1}`}>
        {cards.map((card) => (
            <Cards key={card.id} titulo={card.titulo} texto={card.texto} />
        ))}
        </div>


        </>
    )
}

export default Home