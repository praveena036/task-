import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import "./App.css";


/* HOME */

function Home() {
  return (
    <div className="page home">

      <div className="big-icon">🎬</div>

      <h1>Welcome to MovieVerse</h1>

      <p>
        Discover movies, explore actors and
        track your watching journey.
      </p>

      <Link to="/movies" className="button">
        Explore Movies 🍿
      </Link>

      <div className="home-cards">

        <div className="info-card">
          <span>🎥</span>
          <h2>Discover</h2>
          <p>Find amazing movies.</p>
        </div>

        <div className="info-card">
          <span>⭐</span>
          <h2>Rate</h2>
          <p>Rate your favorites.</p>
        </div>

        <div className="info-card">
          <span>❤️</span>
          <h2>Enjoy</h2>
          <p>Build your watchlist.</p>
        </div>

      </div>

    </div>
  );
}


/* ABOUT */

function About() {
  return (
    <div className="page">

      <div className="big-icon">🍿</div>

      <h1>About MovieVerse</h1>

      <p>
        MovieVerse is a simple movie discovery
        application created with React.
      </p>

      <div className="large-card">

        <h2>🎞️ Our Mission</h2>

        <p>
          We make it easy to discover movies,
          explore actors and organize your
          entertainment journey.
        </p>

      </div>

    </div>
  );
}


/* CONTACT */

function Contact() {
  return (
    <div className="page">

      <div className="big-icon">📩</div>

      <h1>Contact MovieVerse</h1>

      <p>
        Have a movie suggestion?
        Send us a message!
      </p>

      <div className="form-card">

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          placeholder="Your message"
        ></textarea>

        <button>
          Send Message 🚀
        </button>

      </div>

    </div>
  );
}


/* MOVIES */

function Movies() {

  const movies = [
    {
      title: "Interstellar",
      genre: "Sci-Fi",
      rating: "⭐ 9.0",
      icon: "🚀",
    },
    {
      title: "Inception",
      genre: "Thriller",
      rating: "⭐ 8.8",
      icon: "🌀",
    },
    {
      title: "The Batman",
      genre: "Action",
      rating: "⭐ 8.5",
      icon: "🦇",
    },
    {
      title: "Avatar",
      genre: "Fantasy",
      rating: "⭐ 8.7",
      icon: "🌌",
    },
    {
      title: "Joker",
      genre: "Drama",
      rating: "⭐ 8.4",
      icon: "🃏",
    },
    {
      title: "Dune",
      genre: "Adventure",
      rating: "⭐ 8.6",
      icon: "🏜️",
    },
  ];

  return (
    <div className="page">

      <div className="big-icon">🎥</div>

      <h1>Movie Collection</h1>

      <p>
        Choose your next movie adventure.
      </p>

      <div className="movie-grid">

        {movies.map((movie) => (

          <div
            className="movie-card"
            key={movie.title}
          >

            <div className="movie-icon">
              {movie.icon}
            </div>

            <h2>{movie.title}</h2>

            <p>{movie.genre}</p>

            <strong>{movie.rating}</strong>

            <button>
              Watch Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}


/* STUDENTS / ACTORS */

function Students() {

  const actors = [
    {
      name: "Movie Star One",
      movies: 24,
      rating: "9.2",
      icon: "🎭",
    },
    {
      name: "Movie Star Two",
      movies: 18,
      rating: "8.9",
      icon: "🌟",
    },
    {
      name: "Movie Star Three",
      movies: 31,
      rating: "9.0",
      icon: "🎬",
    },
    {
      name: "Movie Star Four",
      movies: 15,
      rating: "8.7",
      icon: "🏆",
    },
  ];

  return (
    <div className="page">

      <div className="big-icon">🌟</div>

      <h1>Popular Actors</h1>

      <p>
        Explore the stars behind your favorite movies.
      </p>

      <div className="actor-grid">

        {actors.map((actor) => (

          <div
            className="actor-card"
            key={actor.name}
          >

            <div className="actor-icon">
              {actor.icon}
            </div>

            <h2>{actor.name}</h2>

            <p>
              🎥 {actor.movies} Movies
            </p>

            <strong>
              ⭐ {actor.rating}
            </strong>

          </div>

        ))}

      </div>

    </div>
  );
}


/* DASHBOARD */

function Dashboard() {
  return (
    <div className="page">

      <div className="big-icon">📊</div>

      <h1>My Movie Dashboard</h1>

      <p>
        Track your movie journey.
      </p>

      <div className="stats">

        <div className="stat-card">
          <span>🎬</span>
          <h2>42</h2>
          <p>Movies Watched</p>
        </div>

        <div className="stat-card">
          <span>⭐</span>
          <h2>18</h2>
          <p>Favorites</p>
        </div>

        <div className="stat-card">
          <span>❤️</span>
          <h2>25</h2>
          <p>Watchlist</p>
        </div>

        <div className="stat-card">
          <span>🏆</span>
          <h2>7</h2>
          <p>Achievements</p>
        </div>

      </div>

      <div className="large-card">

        <h2>🎯 Monthly Goal</h2>

        <div className="progress-bar">
          <div className="progress">
            75%
          </div>
        </div>

        <p>
          15 of 20 movies watched
        </p>

      </div>

    </div>
  );
}


/* LOGIN */

function Login() {
  return (
    <div className="page login-page">

      <div className="login-card">

        <div className="big-icon">
          🔐
        </div>

        <h1>MovieVerse Login</h1>

        <p>
          Continue your movie journey.
        </p>

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>
          Login 🎬
        </button>

      </div>

    </div>
  );
}


/* FULL ROUTING APP */

function App() {

  return (
    <BrowserRouter>

      <nav className="navbar">

        <Link to="/" className="logo">
          🎬 MovieVerse
        </Link>

        <div className="links">

          <Link to="/">
            Home
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          <Link to="/movies">
            Movies
          </Link>

          <Link to="/students">
            Actors
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/login">
            Login
          </Link>

        </div>

      </nav>


      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/movies"
          element={<Movies />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;