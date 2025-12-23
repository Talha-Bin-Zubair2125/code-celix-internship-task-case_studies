
<<<<<<< HEAD
import Case_studies from "./component/case_studies";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";

function App() {
=======
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pricing from './component/pricing';

function App() {
  

>>>>>>> 1a36059f44260d08d8a98a801fdca8bdfbb2d17e
  return (
    <>
      <BrowserRouter>
        <Routes>
<<<<<<< HEAD
          <Route path="/" element={<Case_studies />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
=======
          <Route path = "/" element = {<Pricing/>}></Route>
        </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App
>>>>>>> 1a36059f44260d08d8a98a801fdca8bdfbb2d17e
