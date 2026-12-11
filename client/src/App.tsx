import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Experiences from './components/Activities'
import Hero from './components/Hero'
export default function App() {
  return (
    <main>
      <Header/>
      <Hero portraitSrc='../../data/me.jpg'/>
      <About/>
      <Projects/>
      <Experiences/>
    </main>
  )
}
