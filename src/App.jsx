import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import GeneralInfo from "./components/GeneralInformation"
import Education from "./components/EducationHistory"
import Experience from "./components/Experiences"


function App() {
  return (
    <div className="container">
      <h1>CV Application</h1>

      <GeneralInfo />
      <Education />
      <Experience />
    </div>
  );
}

export default App;