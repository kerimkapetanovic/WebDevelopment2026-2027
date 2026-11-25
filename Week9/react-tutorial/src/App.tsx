
import './App.css'
import Content from './components/Content'
import Header from './components/Header'
import Footer from './components/Footer'
import Welcome from './components/Welcome'
import Counter from './components/Counter'
import TailwindExample from './components/TailwindExample'

function App() {

  return (
    <>
      <Header />
      <Welcome name="John Doe" age={30} />
      <Welcome name="Jane Smith" age={25} />
      <Counter />
      <Footer />
      <TailwindExample />
    </>
  )
}

export default App
