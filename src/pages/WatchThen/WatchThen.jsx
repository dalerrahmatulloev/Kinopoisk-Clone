import "./WatchThen.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const WatchThen = ({ token, apiUrl2 }) => {
  const watchThen = JSON.parse(localStorage.getItem("watchThen")) || [];
  const years = Array.from(
    { length: new Date().getFullYear() - 1899 },
    (_, i) => new Date().getFullYear() - i,
  );
  
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [genres, setGenres] = useState("");
  const [year, setYear] = useState("");
  
  const [films, setFilms] = useState([]);
  const filteredFilms = films.filter((el) => {
    const typeBool = !type | el.type === type
    const statusBool = !status | el.status === status
    const genresBool = !genres | el.genres === genres
    const yearBool = !year | el.year === year

    return typeBool && statusBool && genresBool && yearBool
  })

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const responses = await Promise.all(
          watchThen.map((id) =>
            axios.get(`${apiUrl2}/${id}`, {
              headers: {
                "X-API-KEY": token,
              },
            }),
          ),
        );

        setFilms(responses.map((response) => response.data));
      } catch (error) {
        console.error(error);
      }
    };

    fetchFilms();
  }, [apiUrl2, token]);

  return (
    <div className="cntr">
      <h1 className="watchThen__h1">Буду смотреть</h1>
      <div className="watchThen">
        <div className="">
          <form className="filters">
            <label htmlFor="type">Тип:</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              name="type"
              id="type"
            >
              <option value="">Все</option>
              <option value="movie">Фильмы</option>
              <option value="tv-series">Сериалы</option>
              <option value="cartoon">Мультфильмы</option>
              <option value="animated-series">Мультсериал</option>
              <option value="anime">Аниме</option>
            </select>

            <label htmlFor="status">Статус:</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              name="status"
              id="status"
            >
              <option value="">Все</option>
              <option value="announced">Анонсирован</option>
              <option value="completed">Завершён</option>
              <option value="filming">Снимается</option>
              <option value="post-production">Пост-продакшн</option>
              <option value="pre-production">Подготовка</option>
            </select>

            <label htmlFor="genres">Жанры:</label>
            <select
              value={genres}
              onChange={(e) => setGenres(e.target.value)}
              name="genres"
              id="genres"
            >
              <option value="">Все</option>
              <option value="драма">Драма</option>
              <option value="комедия">Комедия</option>
              <option value="мелодрама">Мелодрама</option>
              <option value="ужасы">Ужасы</option>
            </select>

            <label htmlFor="year">Год:</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              name="year"
              id="year"
            >
              <option value="">Все</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </form>
        </div>

        <div className="films flb">
          {filteredFilms.map((film) => (
            <Link to={`/film/${film.id}`} key={film.id}>
              <div className="film-item">
                {film.rating?.kp && (
                  <div className="film-item__rating">
                    {film.rating.kp.toFixed(1)}
                  </div>
                )}
                {film.poster?.url ? (
                  <img src={film.poster.url} alt={film.name} />
                ) : (
                  <img
                    src="https://yastatic.net/s3/kinopoisk-frontend/common-static/img/projector-logo/placeholder.svg"
                    alt=""
                  />
                )}
                <h2>{film.name || "Название отсутствует"}</h2>
                <p>
                  {[
                    film.year,
                    film.genres
                      ?.slice(0, 2)
                      .map((el) => el.name)
                      .join(", "),
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WatchThen;
