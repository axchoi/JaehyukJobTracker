import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'




interface Application {
  id: number;
  company: string;
  position: string;
  link: string;
  status: string;
}

const applications : Application[] = [
  {
    id: 1,
    company: "Amazon",
    position: "Software engineer",
    link: "asldfskfl.com",
    status: "Applied"
  },
  {
    id: 2,
    company: "Fortinet",
    position: "QA Developer",
    link: "fortinet.com",
    status: "Interview"
  }
]

function App() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("jobApplications")
    return savedCount ? Number(savedCount) : 0

  })

  useEffect(() => {
  localStorage.setItem("jobApplications", count.toString())
}, [count])

  return (  
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Jaehyuk's Job Tracker</h1>
          <p>
            <code>this is how to write some code</code> 
          </p>
        </div>

        {/* Application count goes here */}

        {/* Application list goes here */}
        <button
          type="button"
          className="counter"
          
          onClick={() => setCount((count) => count + 1)}
        
        >

          Applied to {count} jobs so far
        </button>
      
                <button
          type="button"
          className="counter"
          
          onClick={() => setCount((count) => count - 1)}
        
        >

          Decrement
        </button>

{applications.map((application) => (
  <div key={application.id}>
    <h3>{application.company}</h3>
    <p>{application.position}</p>
    <a href={`https://${application.link}`} target="_blank" rel="noreferrer">
      Job Link
    </a>
    <p>{application.status}</p>
  </div>
  
))}

      </section>

      <div className="ticks"></div>

      {/* <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            
            
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section> */}

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )

}

export default App
