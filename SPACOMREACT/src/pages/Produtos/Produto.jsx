import styles from "./Produto.module.css";
import Produtos from "../../components/Produtos/Produtos";
import imgs1 from "../../assets/img/Casaco1.webp";
import imgs2 from "../../assets/img/Vestido2.webp";
import imgs3 from "../../assets/img/Conjunto3.webp";
import imgs4 from "../../assets/img/Vestido4.webp";

const cards = [
  {
    id: 1,
    titulo: "Casaco Solto Manga Longa Alongado Marrom",
    texto: "RS2.399,90",
    icone: imgs1,
  },
  {
    id: 2,
    titulo: "Casaco Solto Manga Longa Alongado Marrom",
    texto: "RS2.759,90",
    icone: imgs2,
  },
  {
    id: 3,
    titulo: "Casaco Solto Manga Longa Alongado Marrom",
    texto: "RS1.999,90",
    icone: imgs3,
  },
  {
    id: 4,
    titulo: "Casaco Solto Manga Longa Alongado Marrom",
    texto: "RS899,90",
    icone: imgs4,
  },
];
function Produto() {
  return (
    <>
      <section className={`page ${styles.homePage}`}>
        <h2 className={styles.title}></h2>
      </section>

      <div className={`cards ${styles.produto}`}>
        {cards.map((card) => (
          <Produtos
            key={card.id}
            titulo={card.titulo}
            texto={card.texto}
            icone={card.icone}
          />
        ))}
      </div>
    </>
  );
}

export default Produto;
