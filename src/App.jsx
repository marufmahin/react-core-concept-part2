import Counter from "./Counter"
import Batsman from "./Batsman"
import './App.css'


function App() {
  
 function handleClick(){
    alert('I am clicked')
 }

 const handleClick3 = () => {
    alert('Clicked 3')
 }

 const handleAdds = (num) => {
  const newNum = num + 5;
  alert(newNum);

}
  return (
    <> 
      <h3>Vite + React</h3> 

       <Batsman></Batsman>
      <Counter></Counter>
     


      {/* <button onclick="handlerClick()">Click Me</button>    */}
      
      <button onClick={handleClick}>Click Me</button>   
     
      <button onClick={function handleClick2(){
        alert('Clicked 2')
      }}>Click Me2</button>

      <button onClick={handleClick3}>Click Me3</button>

      <button onClick={() => alert('Clicked 4')}>Click Me4</button> 

      <button onClick={() => handleAdds(10)}>Click Me5</button> 


    </>
  )
}

export default App
