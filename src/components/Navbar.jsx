import React1, {useeffect} from 'react'

const Navbar = ({ color }) => {
  //case1: run on every render
useEffect(() => {
    alert("i will run on every render")

  }, [])
  //case2: run on first render only
useEffect(() => {
    alert("this is first render")

  }, [])
  //case3: run only when certain value is change
useEffect(() => {
    alert("i am running when color is changed")

  }, [color])
   useEffect(() => {
    alert("this is first render of app.jsx")
    return () => {
      alert("this is unmounting of app.jsx")
    }

  }, []) 
  
  return (
    <div>
      i am navbar of {color} color
    </div>
  )
}

export default Navbar
