"use client"
import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import {motion} from "framer-motion"
const Card = ({data,reference}) => {
  return (
    <>
       <motion.div drag dragConstraints={reference} whileDrag={{scale:1.1}} dragElastic={100} dragTransition={{bounceStiffness:200,bounceDamping:10}} className='cards'>
            <FaRegFileAlt/>
            <p>{data.desc}</p>
            {
              data.tag.isOpen ? (
                <div className="footer">
                  <div className="tag">
                    <h3>{data.tag.tagTitle}</h3>
                  </div>
                </div>  
                ):null
            }
            <div className='footer-in'>
                <h5>{data.filesize}</h5>
                <span >
                  {/* card icons */}
                  {data.close ? <IoClose/>:<FaDownload/>}
                </span>
            </div>  
       </motion.div>
    </>
    
  )
}

export default Card
