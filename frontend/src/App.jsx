import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Instructor from './pages/Instructor'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'

export default function App(){
  return (
    <div className='min-h-screen'>
      <Navbar />
      <main className='container mx-auto px-4 py-8'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/instructor' element={<Instructor />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
        </Routes>
      </main>
    </div>
  )
}
