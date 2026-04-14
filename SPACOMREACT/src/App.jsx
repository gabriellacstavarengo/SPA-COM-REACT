import {Link, Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import Sobre from './pages/Sobre/Sobre'
import Produtos from './pages/Produtos/Produto'
import Contato from './pages/Contato/Contato'
import Equipe from './pages/Equipe/Equipe'

function App () {
  return(
    <div className='app-shell'>
      <header className='topbar'>
        <div className= 'logo'>
        <h1>Lis Blanc</h1>
        </div>

        <div className= 'abas'> 
        <nav className='menu'>
          <Link to="/">Home</Link> 

          <nav className ='menu1'>
          <Link to="/sobre">Sobre</Link> </nav>
          <nav className ='menu2'>
          <Link to="/produtos">Produtos</Link> </nav>
          <nav className ='menu3'>
          <Link to="/contato">Contato</Link> </nav>
          <nav className ='menu4'>
          <Link to="/equipe">Equipe</Link> </nav>
        </nav>
        </div>
      </header>
      

      <main className='content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/sobre' element={<Sobre />} />
          <Route path='/produtos' element={<Produtos />} />
          <Route path='/contato' element={<Contato />} />
          <Route path='/equipe' element={<Equipe />} />
        </Routes>
      </main>
    </div>
  )
}

export default App