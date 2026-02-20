import './App.css';
import Navbar from './componenets/Navbar'
import Create from './componenets/Create';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Read from './componenets/Read';
import Update from './componenets/Update';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route exact path="/" element={<Create />} />
          {/* Read page nammal ini create cheyyum */}
          <Route exact path="/read" element={<Read/>} />
          <Route path="/edit/:id" element={<Update />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;