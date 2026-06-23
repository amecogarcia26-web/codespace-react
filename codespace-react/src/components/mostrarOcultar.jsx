import { useState } from "react"

function MostrarOcultar(){
   
  const [mostrar,SetMostrar]=useState(false);

  return(

    <>
        <button onClick={()=>SetMostrar(!mostrar)}>{mostrar?"ocultar":"mostrar"}</button>

        {mostrar &&<p>React es una biblioteca para crear interfaces.</p>}
            
    </>

  )

}
export default MostrarOcultar