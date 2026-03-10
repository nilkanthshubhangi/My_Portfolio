import logo from './logo.svg';
import React, { Suspense, lazy } from "react";
import './App.css';
// import 'bootstrap/dist/css/bootstrap.min.css';


const AboutMe = lazy(() => import("./My Portfolio/AboutMe"));
const Projects = lazy(() => import("./My Portfolio/Projects"));
const Skills = lazy(() => import("./My Portfolio/Skills"));
const Resume = lazy(() => import("./My Portfolio/Resume"));
const Contact = lazy(() => import("./My Portfolio/Contact"));



function App() {
  return (
    <div className="App">
        <h1 style={{color:'brown'}}>My Portfolio</h1><hr/>

      <Suspense fallback={<p>Loading...</p>}>
        <AboutMe />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>
    </div>
  );
}

export default App;
