import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Contact />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Eterna Events. All rights reserved.
      </footer>
    </>
  )
}
