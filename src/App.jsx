import { Routes, Route } from 'react-router-dom'
import { Online, Offline } from 'react-detect-offline'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import NotFound from './components/NotFound'
import ProductDetails from './components/ProductDetails'
import ProductList from './components/ProductList'


function App() {

  return (
    <>
      <div className="d-flex flex-column vh-100 justify-content-between">
        <Navbar />

        <Online>

          <Routes>
            <Route path='/' element={<ProductList />} />
            <Route path='/Products' element={<ProductList />} />
            <Route path='/About' element={<About />} />
            <Route path='/Contact' element={<Contact />} />
            <Route path='/ProductDetails/:id' element={<ProductDetails />} />
            <Route path='*' element={<NotFound />} />
          </Routes>

        </Online>

        <Offline>
          <div className="alert alert-danger text-center p-5">
              You're Offline. Please check your internet connection
          </div>
        </Offline>
        

        <Footer />
      </div>
    </>
  )
}

export default App
