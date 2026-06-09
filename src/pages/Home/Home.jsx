import "./Home.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = ({ token, apiUrl, apiUrl2, searchQuery }) => {
  const [data, setData] = useState([]);
  const [activeFilter, setActiveFilter] = useState("");

  const filters = [
    { label: "Главная", value: "" },
    { label: "Фильмы", value: "movie" },
    { label: "Сериалы", value: "tv-series" },
    { label: "Мультфильмы", value: "cartoon" },
    { label: "Мультсериал", value: "animated-series" },
    { label: "Аниме", value: "anime" },
  ];

  const searchFilms = async () => {
    try {
      axios
        .get(apiUrl2 + "/search", {
          params: {
            limit: 20,
            query: searchQuery,
          },
          headers: {
            "X-API-KEY": token,
          },
        })
        .then((response) => {
          setData(response.data.docs);
        });
    } catch (error) {
      console.error("Error searching films:", error);
    }
  };

  const filterFilms = async (type) => {
    setActiveFilter(type);

    try {
      axios
        .get(apiUrl, {
          headers: {
            "X-API-KEY": token,
          },
          params: {
            type: type,
            notNullFields: "poster.url",
            limit: 20,
          },
        })
        .then((response) => {
          setData(response.data.docs);
        });
    } catch (error) {
      console.error("Error filtering films:", error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      searchFilms();
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="container flc cntr">
      <div className="container__filters">
        <div className="container__filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={activeFilter === filter.value ? "active" : ""}
              onClick={() => filterFilms(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      <div className="container__films">
        {data.map((film) => (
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
  );
};

export default Home;
