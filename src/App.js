
import './App.css';
import Navbar from './components/Navbar';
// import  Textfom from  './components/Textfom';
import  About  from  './components/About';




function App() {
  return (
   <>
        <Navbar tittle = "utilities"/>
        <div className="container my-3">
       {/* <Textfom heading = "Enter your text"/> */}
       <About/>
       
       
        </div>
       
   </>
  );
}

export default App;
