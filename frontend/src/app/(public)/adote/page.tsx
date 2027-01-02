import AnimalCatalog from "@/features/public/adoption/AnimalCatalog";

import styles from "./page.module.css";

export default function AdoptionPage() {
  return (
    <div className={styles.page}>
      <section>
        <h1>Um novo começo, uma amizade para a vida.</h1>

        <p>
          Conheça os animais que estão esperando por um lar e transforme uma vida
          através da adoção responsável.
        </p>
      </section>

      <section>
        <h2>Animais disponíveis para adoção</h2>
        <AnimalCatalog />
      </section>

      <section>
        <h2>Como funciona a adoção?</h2>

        <p>
          Adotar é assumir um compromisso de cuidado, carinho e responsabilidade.
        </p>

        <ol>
          <li>
            <h3>Conheça os animais</h3>
            <p>Encontre um animal e manifeste seu interesse pela adoção.</p>
          </li>

          <li>
            <h3>Preencha o questionário</h3>
            <p>Compartilhe informações sobre sua rotina e seu ambiente familiar.</p>
          </li>

          <li>
            <h3>Avaliação de compatibilidade</h3>
            <p>A equipe avaliará as condições para uma adoção responsável.</p>
          </li>

          <li>
            <h3>Adoção</h3>
            <p>Após a aprovação, serão orientados os próximos passos da adoção.</p>
          </li>
        </ol>
      </section>
    </div>
  );
}