
import './App.css'
import Button from './components/Button'


function App() {
  return (
          <>
           <Button className={"bg-amber-300"} btnText={"Don't Click"}/>
           <Button className={"bg-red-300"} btnText={"Click"}/>
           <Button btnText={"Hide"}/>
          </>
  )
}

export default App
