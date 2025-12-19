//import React from "react";
//import { BrowserRouter } from "react-router-dom";
//import Count from "./Count";
//import CountDec from "./CountDec.";
//import List from "./List";
//import Slide from "./Slide";
//import Netflix from "./component/Netflix";
/* import Data from "./Data";
function App(){
    /*  return(
    <div className="App">
      <Count/>
    </div>
  )   */ 
   /*  return(
    <div className="App">
      <CountDec/>
    </div>
  )  */
  /* return(
    <div className="App">
      <Data/>
    </div>
  )  */
/*  const fruits = ["Apple", "Banana", "Mango","Guava"];
  return (
    <div>
      <h1>My Fruit List</h1>
      <List items={fruits} />
    </div>
  ); */
 /*  return (
    <div className="App">
      <Slide />
    </div>
  ); */
  /* return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Netflix Series </h1>
      <Netflix />
    </div>
  ); */
//}
//export default App;
/* import { createBrowserRouter,RouterProvider } from "react-router-dom";
import { About } from "./About";
import { Home } from "./Home";
import { Contact } from "./Contact";
import { Product } from "./Product";
 function App()  {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<Home/>,
    },
    {
      path:"/about",
      element: <About/>,
    },
    {
      path:"/contact",
      element:<Contact/>
    },
    {
      path:"/product",
      element:<Product/>,
    },
  ]

  )
 
    return  <RouterProvider router={router}/>
}
  

export default App;

//export default App; */
//import React from "react";
/* import Digital from "../../../REACT JS/mam/Digital";

function App() {
  return (
    <div className="App">
      <Digital />
    </div>
  );
}

export default App; */
//import React from 'react';
// src/App.jsx
/* import React from "react";
import DigitalWatch from "./DigitalWatch.jsx";

function App() {
  return (
    <div>
      <h1>My Digital Watch</h1>
      <DigitalWatch />
    </div>
  );
}
 

export default App; */ 
/* import { useState } from "react";
import Clg from "./Clg";
import { SubjectContext } from "./contextdata";
import Demo from "./Demo"; // optional

function App() {
  const [subject, setSubject] = useState("");

  return (
    <div>
      <Demo />
      <div style={{ width: "100vw", backgroundColor: '#BF92E4', padding: 5 }}>
        <SubjectContext.Provider value={subject}>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Select Subject</option>
            <option value="Maths">Maths</option>
            <option value="Marathi">Marathi</option>
            <option value="History">History</option>
            <option value="Science">Science</option>
          </select>

          <h1>CONTEXT API</h1>
          <button onClick={() => setSubject("")}>Clear value</button>

          <Clg />
        </SubjectContext.Provider>
      </div>
    </div>
  );
}

export default App; */
/* 
import { useState } from "react";
import Background from "./component/Background/Background";
import Navbar from "./component/Navbar/Navbar"; */

//import React from "react";
/* import RegistrationForm from "./RegistrationForm";
import LoginForm from "./LoginForm";
function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Registration</h1>
     <RegistrationForm />
      <LoginForm />
    </div>
  );
}

export default App; */
/* import React from 'react';
import FocusInput from './FocusInput'; // External component

function App() {
  return (
    <div>
      <h1>Welcome to My App</h1>
      <FocusInput />
    </div>
  );
}

export default App;
 */
/* import React, { useState } from 'react';
import SearchBar from './component/SearchBar';
import MovieList from './component/MovieList';
//const API_KEY = process.env.REACT_APP_OMDB_KEY;

const App = () => {
  const [movies, setMovies] = useState([]);

  const fetchMovies = async (query) => {
    const API_KEY = process.env.REACT_APP_OMDB_KEY;
    const res = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=Spiderman`);
    const data = await res.json();
    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <div className="app-container">
      <h1>Movie Search App</h1>
      <SearchBar onSearch={fetchMovies} />
      <MovieList movies={movies} />
    </div>
  );
};

export default App;
 */
// App.jsx
/* import React, { useState } from 'react';
import axios from 'axios';
import MovieList from './component/MovieList.jsx';

const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OMDb API key

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    try {
      const response = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      if (response.data.Search) {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setMovies([]);
    }
  };

  return (
    <div className="container">
      <h1>🎬 Movie Search App</h1>
      <div>
        <input
          type="text"
          placeholder="Enter movie title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div>
      <MovieList movies={movies} />
    </div>
  );
}

export default App;


 */

/* import React, { useState } from 'react';
import axios from 'axios';
import MovieList from './component/MovieList.jsx';

const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OMDb API key

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    try {
      const response = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      if (response.data.Search) {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setMovies([]);
    }
  };

  return (
    <div className="container">
      <h1>🎬 Movie Search App</h1>
      <div>
        <input
          type="text"
          placeholder="Enter movie title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div>
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
 */
/* import React, { useState } from 'react';
import axios from 'axios';
import MovieList from './component/MovieList.jsx';

const API_KEY = 'cb8b1e67'; // Your OMDb API key

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    try {
      const response = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      if (response.data.Search) {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setMovies([]);
    }
  };

  return (
    <div
      className="container"
      style={{
        backgroundColor: '#121212',
        color: 'white',
        minHeight: '100vh',
        width: '100vw',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <h1 style={{ marginBottom: '30px' }}>🎬 MyMovieBox</h1>

      <div style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Enter movie title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') searchMovies();
          }}
          style={{
            padding: '12px',
            fontSize: '16px',
            width: '250px',
            borderRadius: '6px',
            border: 'none',
            outline: 'none',
            backgroundColor: '#1e1e1e',
            color: 'white',
          }}
        />
        <button
          onClick={searchMovies}
          style={{
            padding: '12px 20px',
            fontSize: '16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#00bcd4',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          Search
        </button>
      </div>

      {movies.length > 0 && <h2 style={{ marginBottom: '20px' }}>Results for: "{query}"</h2>}

      <MovieList movies={movies} />
    </div>
  );
}

export default App; */
 
//MOVIE APP
/* import React, { useState } from "react";
import axios from "axios";
import MovieList from "./component/MovieList.jsx";
import Login from "./component/Login.jsx";
import Register from "./component/Register.jsx";

const API_KEY = "cb8b1e67"; 

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [user, setUser] = useState(localStorage.getItem("user") || null);
  const [showRegister, setShowRegister] = useState(false);

  const searchMovies = async () => {
    if (!query) return;
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );
      setMovies(response.data.Search || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      setMovies([]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div
      className="container"
      style={{
        backgroundColor: "#121212",
        color: "white",
        minHeight: "100vh",
        width: "100vw",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {!user ? (
        showRegister ? (
          <Register onRegister={setUser} switchToLogin={() => setShowRegister(false)} />
        ) : (
          <Login onLogin={setUser} switchToRegister={() => setShowRegister(true)} />
        )
      ) : (
        <>
          <h1 style={{ marginBottom: "30px" }}>🎬 Movie Search App</h1>
          <p>Welcome, {user}!</p>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#f44336",
              color: "white",
              padding: "8px 15px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              marginBottom: "20px",
            }}
          >
            Logout
          </button>

          <div style={{ marginBottom: "30px", display: "flex", gap: "10px" }}>
            <input
              type="text"
              placeholder="Enter movie title"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchMovies()}
              style={{
                padding: "12px",
                fontSize: "16px",
                width: "250px",
                borderRadius: "6px",
                border: "none",
                outline: "none",
                backgroundColor: "#1e1e1e",
                color: "white",
              }}
            />
            <button
              onClick={searchMovies}
              style={{
                padding: "12px 20px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#00bcd4",
                color: "white",
                cursor: "pointer",
              }}
            >
              Search
            </button>
          </div>

          {movies.length > 0 && (
            <h2 style={{ marginBottom: "20px" }}>Results for: "{query}"</h2>
          )}

          <MovieList movies={movies} />
        </>
      )}
    </div>
  );
}

export default App;  */  
//APP COUNT
/*  import React from "react";
import Count from "./Count";

function App() {
  return (
    <div className="App">
      <Count />
    </div>
  );
}

export default App;  */
//FRUIT LIST
/* import React from "react";
import List from "./List";

function App() {
  const fruits = ["Apple", "Banana", "Mango", "Guava"];
  return (
    <div>
      <h1>My Fruit List</h1>
      <List items={fruits} />
    </div>
  );
}

export default App; */
//CONTEXT API
/*  import React, { useState } from "react";
import Clg from "./Clg";
import { SubjectContext } from "./contextdata";
import Demo from "./Demo";

function App() {
 const [student, setStudent] = useState("");

  return (
    <div style={{ width: "90vw", backgroundColor: "#BF92E4", padding: 15 }}>
      <Demo />
      <SubjectContext.Provider value={student}>
        <select value={student} onChange={(e) => setStudent(e.target.value)}>
          <option value="">Select Subject</option>
          <option value="Maths">Maths</option>
          <option value="Marathi">Marathi</option>
          <option value="History">History</option>
          <option value="Science">Science</option>
        </select>

        <h1>CONTEXT API</h1>
        <button onClick={() => setStudent("")}>Clear value</button>

        <Clg />
      </SubjectContext.Provider>
    </div>
  );
}

export default App;
   */
//digital watch
/* import React from "react";
import DigitalWatch from "./DigitalWatch.jsx";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>My Digital Watch</h1>
      <DigitalWatch />
    </div>
  );
}

export default App;  
//netflix app
// App.jsx
/* import React from "react";
import Netflix from "./component/Netflix";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>
        🎬 Netflix-style App
      </h1>
      <Netflix />
    </div>
  );
}

export default App;  
 
// App.jsx
/* import React from "react";
import RegistrationForm from "./RegistrationForm";
import LoginForm from "./LoginForm";

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Registration</h1>
      <RegistrationForm />

      <h1 style={{ marginTop: "2rem" }}>Login</h1>
      <LoginForm />
    </div>
  );
}

export default App; */
//website

/* const App =()=>{
let heroData=[
  {text1:"Dive Into",text2:"What you love"},
  {text1:"Indulge",text2:"your passion"},
  {text1:"Give in to",text2:"your passions"},
]
const [heroCount,setHeroCount]=useState(0);
const [playStatus,setPlayStatus]=useState(false);
  return(
    <div>
      <Background playStatus={playStatus} heroCount={heroCount}/>
      <Navbar/>
      <Hero 
      setPlayStatus={setPlayStatus}
      heroData={heroData[heroCount]}
      heroCount={heroCount}
      setHeroCount={setHeroCount}
      playStatus={playStatus}
      />
    </div>
  )
}
export default App; */
//car forst page
/* import React, { useState } from 'react';
import Background from './component/Background/Background';
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';

const App = () => {
  const heroData = [
    { text1: "Dive Into", text2: "What you love" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to", text2: "your passions" },
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  return (
    <div>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <Hero
        heroData={heroData[heroCount]}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
        setPlayStatus={setPlayStatus}
      />
    </div>
  );
};

export default App; 
  
/*website univercity*/
/* import React from 'react';
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';
import Programs from './component/Programs/Programs';
import './index.css';
import Title from './component/Title/Title';
import About from './component/About/About';
import Campuss from './component/Campuss/Campuss';
import Testmonials from './component/Testmonials/Testmonials';
import Contact from './component/Contact/Contact';
import Footer from './component/Footer/Footer';
const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className='container'>
        <Title subTitle='Our Program' title='What we offer' />
        <Programs />
        <About/>
        <Title subTitle='Gallery' title='Campus Photos' />
        <Campuss/>
        <Title subTitle='Testmonials' title='What Student Says' />
        <Testmonials/>
         <Title subTitle='Contact Us' title='Get in touch' />
         <Contact/>
         <Footer/>
      </div>
    </div>
  );
}

export default App;  
 
  