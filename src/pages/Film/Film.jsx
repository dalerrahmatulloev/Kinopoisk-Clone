import "./Film.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Film = ({ token, apiUrl2 }) => {
  const { id } = useParams();
  const [film, setFilm] = useState(null);

  const watchThen = () => {
    const watchThen = [
      ...(JSON.parse(localStorage.getItem("watchThen")) || []),
      id,
    ];

    localStorage.setItem("watchThen", JSON.stringify(watchThen));
  };

  useEffect(() => {
    axios
      .get(`${apiUrl2}/${id}`, {
        headers: {
          "X-API-KEY": token,
        },
      })
      .then((response) => {
        setFilm(response.data);
      });
  }, [id, token, apiUrl2]);

  if (!film) return <h1>Loading...</h1>;

  return (
    <div className="film">
      <div className="film__backdrop">
        <img src={film.backdrop?.url} alt={film.name} />
      </div>

      <div className="film__overlay" />

      <div className="film__content">
        {film.logo?.url ? (
          <img className="film__logo" src={film.logo.url} alt={film.name} />
        ) : (
          <h1>{film.name}</h1>
        )}

        <div className="film__meta">
          <span className="film__rating">{film.rating?.kp?.toFixed(1)}</span>
          <span>{film.genres.map((el) => el.name + ", ")}</span>
          <span>{film.countries[0].name}</span>
          <span>{film.year}</span>
          <span>{film.movieLength} мин</span>
          <span>{film.ageRating}+</span>
        </div>

        <p className="film__desc">
          {film.shortDescription || film.description}
        </p>

        <button onClick={watchThen} className="film__button">
          Буду смотреть
        </button>
      </div>
    </div>
  );
};

export default Film;
