import logo from './logo.svg';
import './App.css';
import Welcome from './Component/Welcome';
import Greeting from './Component/Greeting';
import { FirstComponent as FC , SecondComponent as SC} from './Component/MyComponents';
import MC from './Component/MyComponents';
import HelloWorld from './Component/HelloWorld';


function App() {
  return (
    <div className="App">
        {/* <Welcome name="Tony"/>
        <Welcome name="Steve"/> */}
        
        {/* <Greeting name="Dr. Banner"/>         */}

        {/* <FC/>
        <SC/>
        <MC/> */}

        <HelloWorld/>

    </div>
  );
}

export default App;
