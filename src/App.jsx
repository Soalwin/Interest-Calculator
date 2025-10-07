import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';




function App() {
  const [principle, setPrinciple] = useState(0)
  const [rate, setRate] = useState(0)
  const [year, setYear] = useState(0)
  const [interest, setInterest] = useState(0)

  const [invalidprinciple, setinvalidprinciple] = useState(false)
  const [invalidrate, setinvalidrate] = useState(false)
  const [invalidyear, setinvalidyear] = useState(false)

  const validateInputs = (inputTag)=> {
    const {name,value} = inputTag
    console.log(name,value);
    console.log(value.match(/^[0-9]*.?[0-9]+$/));
    // console.log(!!value.match(/^\d*.?\d+$/))


    if(name=="principle"){
      
      if(!!value.match(/^[0-9]*.?[0-9]+$/)){
        setPrinciple(value)
        setinvalidprinciple(false)

      }else{
        setinvalidprinciple(true)
      }
    }

     else if(name=="rate"){
      if(!!value.match(/^[0-9]*.?[0-9]+$/)){
      setRate(value)
      setinvalidrate(false)

      }else{
        setinvalidrate(true)
      }
    }

     else if (name=="year"){
      
      if(!!value.match(/^[0-9]*.?[0-9]+$/)){
        setYear(value)
        setinvalidyear(false)
      }else{
        setinvalidyear(true)
      }
    }
  }

  const handleCalculate=(e)=>{
    e.preventDefault()
    console.log("inside");
    if(principle&& rate&& year){
      setInterest(principle*rate*year/100)
    }else{
      alert("pleasse fill form")
    }
    
  }

  const handleReset = ()=>{
    setInterest(0)
    setRate(0)
    setYear(0)
    setPrinciple(0)
    setinvalidprinciple(false)
    setinvalidrate(false)
    setinvalidyear(false)

  }

  return (
    <>
      <div style={{width:'100%', minHeight:'100vh'}} className='d-flex justify-content-center bg-dark align-items-center'>
        <div style={{width:'600px'}} className='bg-light rounded p-5'>
          <h3>Simple Interest Calculator</h3>
          <p>Calculate Your Simple Intrest Easily</p>
          <div className='bg-info p-3 text-light text-center rounded'>
            <h1>$1500</h1>
            <p >Total Simple Intrest</p>
          </div>
          <form className='mt-5'>
            {/* principle */}
            <div className='mb-3'>
              <TextField onChange={(e)=>validateInputs(e.target)} value={principle || ""} id="outlined-basic" label="principle" name="principle" variant="outlined" />
            </div>
            {/* invalid principle */}
            {invalidprinciple && <div className='mb-3 text-danger'>
              Invalid principle Amount
            </div>}


             {/* Rate */}
            <div className='mb-3'>
              <TextField onChange={(e)=>validateInputs(e.target)} value={rate || ""} id="rate" name="rate" label="rate" variant="outlined" />
            </div>
              {/* invalid rate */}
            {invalidrate && <div className='mb-3 text-danger'>
              Invalid Rate Amount
            </div>}
             

             {/* Year */}
            <div className='mb-3'>
              <TextField onChange={(e)=>validateInputs(e.target)} value={year || ""} id="outlined-basic" name="year" label="Year" variant="outlined" />
            </div>
             {/* invalid year */}
            {invalidyear && <div className='mb-3 text-danger'>
              Invalid Year 
            </div>}


            <Stack direction="row" spacing={2}>
               <Button  type='submit' onClick={handleCalculate} disabled={invalidprinciple|| invalidrate|| invalidyear} style={{width:'50%', height:'70px'}} variant="contained">Calculate</Button>
                <Button onClick={handleReset} style={{width:'50%', height:'70px'}}variant="outlined">Reset</Button>
            </Stack>
          </form>
        </div>
        </div>
        
        
    </>
  )
}

export default App
