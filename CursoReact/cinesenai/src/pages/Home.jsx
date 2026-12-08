<<<<<<< HEAD
// useState => Controlar o estado e useEffects =>
import { useEffect, useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";
import { api } from "../services/api";
=======
import { useEffect,   useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2

const GENERO_LABELS = {
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};

<<<<<<< HEAD
export const Home = () => {
  // variaveis no estados
  // nome [Função pra alterar] = valor inicial
  const [filmes, setFilmes] = useState([]);

  const carregarFilmes = async () => {
    setLoading(true);
    setErro("");

    // try (Tentar) / Caatch (Pegar)
    try {
      const data = await api.filmes.listar();
      setFilmes(data);
    } catch (err) {
      setErro("Erro ao carregar o catálogo de filmes.");
    } finally {
      // Executa no caso Try e no caso catch
      setLoading(false);
    }
  };

  // Ao carregar a pagina carregue od filmes
  // Função (Diz o que fazer)
  // Array de Dependencias
  useEffect(() => {
    carregarFilmes();
  }, []);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectGenre] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredMovies = filmes.slice(0, 5);
  const featuredMovie = featuredMovies[activeIndex];

  const filteredFilmes = filmes.filter((filme) => {
    const matchesSearch =
      filme.titulo.toLowerCase().includes(search.toLowerCase()) ||
      (filme.descricao &&
        filme.descricao.toLowerCase().includes(search.toLowerCase()));

    const matchesGenre = selectedGenre === "" || filme.genero === selectedGenre;
=======


export const Home = () => {

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    // fetch puxa a requisição
    fetch("/api/filmes")
    .then((resposta) => resposta.json()) // pegou o json  e converteu 
    .then((dados) => setFilmes(dados));
  }, []);

  const featuredMovies = filmes.slice(0, 5);
  const featuredMovie = featuredMovies[activeIndex];  // vai guardar o carrosel e buscar aonde a posição dele está

  const filteredFilmes = filmes.filter((filme) => {
    const matchesSearch = filme.titulo.toLowerCase().includes(search.toLowerCase()) || (filme.descricao && filme.descricao.toLowerCase().includes(search.toLowerCase())); //tudo minusculo

    const matchesGenre = selectedGenre === "" || filme .genero === selectedGenre;
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
<<<<<<< HEAD
      {featuredMovie && (
        <div
          className="featured-banner"
          key={featuredMovie.id}
          style={{
            backgroundImage: featuredMovie.urlPoster
              ? `url(${featuredMovie.urlPoster})`
              : "none",
          }}
        >
          <div className="featured-content">
            <span className="badge badge-primary featured-badge">
              Em Destaque
            </span>
            <h1 className="featured-title">{featuredMovie.titulo}</h1>
            <p className="featured-desc">
              {featuredMovie.descricao
                ? featuredMovie.descricao.substring(0, 180) + ".."
                : "Sem descrição disponível."}
            </p>

            <div className="featured-actions">
              <span className="featured-meta">
                <strong>Duração: </strong>
                {featuredMovie.duracaoMinutos} min
              </span>

              <span className="badge badge-success">
                {GENERO_LABELS[featuredMovie.genero] || featuredMovie.genero}
              </span>

              <a
                href={`/sessoes?filmeId=${featuredMovie.id}`}
                className="btn btn-primary featured-cta"
              >
                Ver Sessões
              </a>
            </div>
=======

      {/* so faz se for verdade */}
      {featuredMovie && (

        <div className="featured-banner"
        key={featuredMovie.id}
        style={{backgroundImage: featuredMovie.urlPoster ? `url(${featuredMovie.urlPoster})` : 'none'}}
        
        >

          <div className="featured-content">

            <span className="badge badge-primary featured-badge"> Em Destaque</span>
            <h1 className="featured-tittle">{featuredMovie.titulo}</h1>
            <p  className="featured-desc"> 
              {featuredMovie.descricao 
              ? featuredMovie.descricao.substring(0, 180) + ".."
              : "Sem descrição disponível."
              }
            </p>

            <div className="featured-actions">
                <span className="featured-meta"> 
                  <strong>Duração: </strong>{featuredMovie.duracaoMinutos} min
                </span>

                <span className="badge badge-success">
                  {GENERO_LABELS[featuredMovie.genero] || featuredMovie.genero}
                </span>

                <a href={`/sessoes?filmeId=${featuredMovie.id}`} className="btn btn-primary featured-cta">Ver Sessões</a>
            </div>

              

>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
          </div>

          {featuredMovies.length > 1 && (
            <div className="featured-dots">
<<<<<<< HEAD
              {featuredMovies.map((filme, index) => (
                <button
                  key={filme.id}
                  type="buttom"
                  className={
                    "featured-dot" +
                    (index === activeIndex ? "featured-dot-active" : "")
                  }
                  aria-label={`Mostrar destaque ${filme.titulo}`}
                  onClick={() => setActiveIndex(index)}
                ></button>
              ))}
            </div>
          )}
        </div>
      )}
=======
                {featuredMovies.map((filme, index) =>(
                  <button
                    key={filme.id}
                    type="button"
                    className={'featured-dot' + (index === activeIndex ? 'featured-dot--active' : "")}
                    aria-label={`Mostrar destaque ${filme.titulo}`}
                    onClick={() => setActiveIndex(index)}
                 />
                ))}
            </div>
          )}
            
        </div>


      )} 
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso catálogo</h2>

        <div className="catalog-filters">
<<<<<<< HEAD
          <div className="filter-search">
            <input
              type="text"
              className="form-control"
              placeholder="Pesquisar filmes por título ou descrição..."
              value={search}
              onChange={(e) => setSearch(e.target.value)} // O "e" é cada letra digitada
            />
          </div>

          <div className="filter-genre">
            <select
              className="form-control"
              value={selectedGenre}
              onChange={(e) => setSelectGenre(e.target.value)}
            >
              <option value="">Todos os Gêneros</option>
              {Object.entries(GENERO_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>

            {/* Crie um botão "Limpar" que volta search para texto vazio e selectedGenre para texto vazio. Mostre o botão só quando existir algum filtro ativo. */}

            {(search !== "" || selectedGenre !== "") && (
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setSearch("");
                  setSelectGenre("");
                }}
              >
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>

=======
            <div className="filter-search">
                <input type="text" 
                  className="form-control"
                  placeholder="Pesquisar filmes por título ou descrição..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="filter-genre">
              <select
              className="form-control"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              >
                <option value="">Todos os Gêneros</option>
                {Object.entries(GENERO_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
                {/* Object faz a conversão */}
              </select>

                {(search !== "" || selectedGenre !== "") && (
                  <button className="btn btn-secondary" onClick={() => {setSearch(""); setSelectedGenre("")}}>
                    Limpar
                  </button>
                )}
            </div>
        </div>

      </div>

      {/* <div className="movie-grid">
        {filmes.map((filme) => (
          <FilmeCard
            key={filme.id}
            titulo={filme.titulo}
            genero={GENERO_LABELS[filme.genero] || filme.genero}
            duracaoMinutos={filme.duracaoMinutos}
            urlPoster={filme.urlPoster}
            descricao={filme.descricao}
          />
        ))}
      </div> */}

>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
      <p>
        {filmes.length} {filmes.length === 1 ? "Filme" : "Filmes"} Em cartaz
      </p>

<<<<<<< HEAD
      {loading ? (
        <div className="home-loading">Carregando filmes...</div>
      ) : erro ? (
        <div className="glass home-empty">
          <h3 className="home-empty-title">Ops!</h3>
          <p className="home-empty-text">{erro}</p>
          <button className="btn btn-primary" onClick={carregarFilmes}>
            Tentar de novo
          </button>
        </div>
      ) : filteredFilmes.length > 0 ? (
=======
      {filteredFilmes.length > 0 ? (
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
        <div className="movie-grid">
          {filteredFilmes.map((filme) => (
            <FilmeCard
              key={filme.id}
<<<<<<< HEAD
              id={filme.id}
=======
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
              titulo={filme.titulo}
              genero={GENERO_LABELS[filme.genero] || filme.genero}
              duracaoMinutos={filme.duracaoMinutos}
              urlPoster={filme.urlPoster}
              descricao={filme.descricao}
            />
          ))}
        </div>
      ) : (
        <div className="glass home-empty">
          <svg
            className="home-empty-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
          <h3 className="home-empty-title">Nenhum filme encontrado</h3>
          <p className="home-empty-text">
            Tente alterar os termos da busca ou selecionar outro gênero.
          </p>
        </div>
      )}
    </div>
  );
};
