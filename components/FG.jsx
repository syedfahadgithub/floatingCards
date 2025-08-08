"use client"
import React, { useRef } from 'react'
import Card from './Card';

const FG = () => {
  const ref = useRef(null)
  const data = [
    {
      desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti, commodi",filesize:".9mb",
      close:false, tag:{isOpen:true, tagTitle:"Download Now",tagColor:"green"},
    },
    {
      desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti, commodi",filesize:".9mb",
      close:true, tag:{isOpen:false, tagTitle:"Download Now",tagColor:"green"},
    },
    {
      desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti, commodi",filesize:".9mb",
      close:false, tag:{isOpen:true, tagTitle:"Download Now",tagColor:"green"},
    },
  ];
  return (
    <>
      <div ref={ref} id='FG'>
        {data.map((item,index)=>(
        <Card data={item} reference={ref} />
        ))}
      </div>
    </>
    
  )
}

export default FG
