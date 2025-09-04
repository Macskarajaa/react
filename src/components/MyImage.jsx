import React from 'react'
import { useState } from 'react';
import { Spinner } from 'reactstrap';

export const MyImage = ({nr,loading,setLoading})=> {
    //const [nr,loading,setLoading]=useState(true)

    console.log(nr)
    const url = `https://picsum.photos/id/${nr}/200/300?image=0
`
    return (
    <div>
        {/*
            loading &&
            <Spinner>
                Loading...
            </Spinner>
        */}
      <img src={url} alt="" className='img-fluid rounded thumbnail'
       onLoad={()=>setLoading(false)}
       onError={()=>setLoading(false)}
       style={{display: loading ? "none" : "block"}}
        />

     
      
    </div>
  )
}


