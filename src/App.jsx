import { Route, Routes ,Link } from 'react-router'
import JavascriptRoad from './page/javascriptRoad'
import RactRoad from './page/reactRoad'
import PythonRoad from './page/pythonRoad'
import BackendRoad from './page/backendRoad'
import TreydingRoad from './page/treydingRoad'
import './App.css'

function App() {

  return (
    <div className="container">
      <aside>
        <Link to={'/javascript'}>JavaScript</Link> 
        <Link to={'/react'}>React</Link> 
        <Link to={'/python'}>Python</Link> 
        <Link to={'/backend'}>Backend</Link> 
        <Link to={'/treyding'}>Treyding</Link> 
      </aside>
        <main>
          <Routes>
            <Route path='/javascript' element={<JavascriptRoad/>} />
            <Route path='/react' element={<RactRoad/>} />
            <Route path='/python' element={<PythonRoad/>} />
            <Route path='/backend' element={<BackendRoad/>} />
            <Route path='/treyding' element={<TreydingRoad/>} />
          </Routes>
        </main>
    </div>
  )   
}
document.addEventListener('click',(e)=>{
  e.target.classList.toggle('green')
})
export default App
