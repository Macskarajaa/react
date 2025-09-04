import React from 'react'
import { Button } from 'reactstrap';
import { CiSquarePlus } from "react-icons/ci";
import { CiSquareMinus } from "react-icons/ci";
import { useState } from 'react';
import { MyImage } from './MyImage';



export const Counter = () => {
    let [nr,setNr]=useState(0)
    const [loading,setLoading]=useState(true)

    const decrement=()=>{
        setNr(nr-1)
        setLoading(true)
    }

    const increment=()=>{
        setNr(nr+1)
        setLoading(true)
    }
  return (
    <div>
        <div className='p-5 flex gap-2 justify-content-center   '>
                <Button color="dark" onClick={()=>setNr(nr-1)}>
                    
                <CiSquareMinus />
                
                </Button>

                    {' '}

                    <Button color={nr > 0 ? "success" : "danger"}> {nr}
                    
                    
                </Button>
                
                    {' '}

                    <Button color="dark"  onClick={()=>setNr(nr+1)}>
                    
                    <CiSquarePlus />
                    
                </Button>

                
                    {' '}
        </div>
            <div>
                {nr>0 && <MyImage nr={nr}loading={loading} setLoading={setLoading}/>}
            </div>
    </div>
  )
}

