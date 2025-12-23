
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pricing from './component/pricing';

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path = "/" element = {<Pricing/>}></Route>
        </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App
