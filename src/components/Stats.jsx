import { STATUS_CONCLUIDO, STATUS_LENDO, STATUS_QUERO_LER } from "../constants";

export default function Stats({ books }) {
  const count = (status) => books.filter((b) => b.status === status).length;

  const items = [
    { label: "Total de livros", value: books.length },
    { label: "Concluídos", value: count(STATUS_CONCLUIDO) },
    { label: "Em andamento", value: count(STATUS_LENDO) },
    { label: "Quero ler", value: count(STATUS_QUERO_LER) },
  ];

  return (
    <section className="stats" aria-label="Indicadores da coleção">
      {items.map((item) => (
        <div className="stat" key={item.label}>
          <span className="stat-value">{item.value}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </section>
  );
}
