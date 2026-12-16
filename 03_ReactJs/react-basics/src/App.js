import logo from './logo.svg';
import './App.css';
import Welcome from './Component/Welcome';
import Greeting from './Component/Greeting';

function App() {
  return (
    <div className="App">
        {/* <Welcome name="Tony"/>
        <Welcome name="Steve"/> */}
        <Greeting name="Dr. Banner"/>        
    </div>
  );
}

export default App;
