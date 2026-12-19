import logo from './logo.svg';
import './App.css';
import Welcome from './Component/Welcome';
import Greeting from './Component/Greeting';
import { FirstComponent as FC , SecondComponent as SC} from './Component/MyComponents';
import MC from './Component/MyComponents';
import HelloWorld from './Component/HelloWorld';
import Student from './Component/Student';
import Employee from './Component/Employee';
import User from './Component/User';
import EventHandling from './Component/EventHandling';
import ConditionRendering from './Component/ConditionalRendering';

function App() {

  // const student={
  //     firstName:"Natasha",
  //     lastName:"Romanoff",
  //     studentEmail:"natRom112@gmail.com"
  // }

  const arr = ['HTML' , 'CSS' , 'Javascript'];

  return (
    <div className="App">
        {/* <Welcome name="Tony"/>
        <Welcome name="Steve"/> */}
        
        {/* <Greeting name="Dr. Banner"/>         */}

        {/* <FC/>
        <SC/>
        <MC/> */}

        {/* <HelloWorld/> */}

        {/* <User/> */}

        {/* <EventHandling/> */}

        <ConditionRendering/>
        
    </div>
  );
}

export default App;
