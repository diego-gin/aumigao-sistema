import styles from "./SearchBar.module.css";


export default function SearchBar() {
  return (
    <form
      action="/busca"
      method="get"
      role="search"
      className={styles.searchBar}
    >
      <input
        type="search"
        name="q"
        placeholder="Buscar no site"
        aria-label="Buscar no site"
        required
      />

      <button type="submit">Buscar</button>
    </form>
  );
}