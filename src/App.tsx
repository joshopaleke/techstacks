import { TagTrail } from './components/TagTrail'

function App() {
  return (
    <main className="challenge-page">
      <nav className="challenge-nav" aria-label="Challenge details">
        <span>DAY 10</span>
        <span>ANIMATION</span>
        <span>FUN &amp; INTERESTING</span>
        <span>CHALLENGING</span>
      </nav>

      <h1 className="challenge-title" aria-label="30 days challenge">
        <span>30 DAYS</span>
        <span>CHALLENGE</span>
      </h1>

      <TagTrail />
    </main>
  )
}

export default App
