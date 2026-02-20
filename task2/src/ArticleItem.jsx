import { useState } from "react";

function ArticleItem({ article, onClickRemove }) {

  // Локальное состояние раскрытия
  const [isOpened, setIsOpened] = useState(false);

  function handleToggle(e) {
    e.preventDefault();
    setIsOpened(!isOpened);
  }

  return (
    <li>
      <a href={`#${article.id}`} onClick={handleToggle}>
        {article.title}
      </a>

      <button onClick={() => onClickRemove(article.id)}>
        ×
      </button>

      <p style={{ display: isOpened ? "block" : "none" }}>
        {article.summary}
      </p>
    </li>
  );
}

export default ArticleItem;
