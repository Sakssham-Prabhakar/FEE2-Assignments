import React, { useRef } from 'react'
import { useState,useEffect } from 'react';
const limit=30;

const Infinitescrolling = () => {
    const [product,setproduct]=useState([]);
    const [loading,setloading]=useState(false);
    const [error,seterror]=useState(null);
    const [skip,setskip]=useState(0);
    const [total,settotal]=useState(null);

    const loadingref=useRef(null);
    const moredata=total==null|| skip<total
    async function loadingdata(){
        setloading(true);
        seterror(null);
        try{
            const res=await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
            if(!res.ok) throw new Error("API REquest Failed");
            const data=await res.json()
            console.log(data)
            setproduct(prev=>[...prev,...data.products]);
            setskip(prev=>prev+30)
            settotal(data.total);
        }
        catch(error){
            seterror(error.message);
        }
        finally{
            setloading(false)
        }
    }

    useEffect(()=>{
        if(loading || error||!moredata) return
        const observer=new IntersectionObserver(
            ([entry])=>{
                if(entry.isIntersecting) loadingdata()
            },{rootMargin:"0px 0px 50px 0px"}
        )
        observer.observe(loadingref.current)

        return ()=>observer.disconnect();

    },[skip,loading,moredata,error])
  return (
    <>
        <h1>Infine Scrolling</h1>
        <ol>
            {product.map((product)=>{
                return (<li key={product.id}>{product.title}</li>)
            })}
        </ol>

        {error && (<p>Failed: {error} <button onClick={loadingdata}>Retry</button></p>)}

        <div ref={loadingref}>
            {loading && "loading..."}
            {!moredata && (<p>No more products</p>)}
        </div>
    </>

  )
}

export default Infinitescrolling