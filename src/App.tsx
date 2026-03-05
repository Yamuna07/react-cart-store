import Navbar from "./components/Navbar"
import ProductList from "./components/ProductList"
import "./index.css"

function App() {

  return (
    <div className="app">

      <Navbar />

      <main>
        <ProductList />
      </main>

    </div>
  )
}

export default App