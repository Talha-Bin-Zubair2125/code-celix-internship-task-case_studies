
import Case_studies from "./component/case_studies";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Case_studies />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
