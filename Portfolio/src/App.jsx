import Navbar from './components/Navbar'
import './App.css'
const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <section id="home">
          <h1>Home</h1>
          <p>Welcome to my portfolio!</p>
        </section>
        <section id="about">
          <h1>About</h1>
          <p>Learn more about me.</p>
        </section>
        <section id="contact">
          <h1>Contact</h1>
          <p>Get in touch with me.</p>
        </section>
        {/* in progress */}
      </main>
    </>
  )
}

export default App