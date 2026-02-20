import { useState } from "react";
import AddArticle from "./AddArticle";
import ArticleList from "./ArticleList";

function ArticleManager() {

  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  function onClickAdd() {
    if (!title || !summary) return;

    const newArticle = {
      id: Date.now(),
      title: title,
      summary: summary
    };

    setArticles([...articles, newArticle]);
    setTitle("");
    setSummary("");
  }

  function onClickRemove(id) {
    setArticles(articles.filter(article => article.id !== id));
  }

  return (
    <div style={{ padding: "20px" }}>

      <AddArticle
        name="Articles"
        title={title}
        summary={summary}
        onChangeTitle={(e) => setTitle(e.target.value)}
        onChangeSummary={(e) => setSummary(e.target.value)}
        onClickAdd={onClickAdd}
      />

      <ArticleList
        articles={articles}
        onClickRemove={onClickRemove}
      />

    </div>
  );
}

export default ArticleManager;
