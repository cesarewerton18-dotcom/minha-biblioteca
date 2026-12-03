// A classe Tarefa não tem campo de imagem, então a capa é gerada
// automaticamente: a cor depende do título (sempre a mesma para o mesmo livro).
const COVER_COLORS = ["#6b4430", "#3f4f3a", "#7a3b3b", "#35485a", "#8c6a2f", "#4a3b5c"];

function colorFor(text) {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return COVER_COLORS[hash % COVER_COLORS.length];
}

export default function BookCover({ titulo, autor }) {
  return (
    <div className="cover" style={{ backgroundColor: colorFor(titulo) }} aria-hidden="true">
      <span className="cover-title">{titulo}</span>
      {autor && <span className="cover-author">{autor}</span>}
    </div>
  );
}
