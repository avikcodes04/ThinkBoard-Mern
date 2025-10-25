import React from 'react'
import { Link } from 'react-router-dom';
import {PlusIcon} from "lucide-react"


const Navbar = () => {
  return <header className=' text-xl font-bold bg-base-300 border-b border-base-content/10'>
    <div className='max-w-6xl mx-auto p-4'>
        <div className='flex items-center justify-between'>
            <h1 className='text-5xl font-bold text-primary font-outfit tracking-tight' style={{fontFamily: 'Outfit, sans-serif'}}>
                ThinkBoard
            </h1>
            <div className='flex items-center gap-4'>
               <Link to={"/create"} className='btn p-2 btn-primary'>
               
                    <PlusIcon className='size-6'/>
               </Link>
                
            </div>
        </div>
    </div>
  </header>
}

export default Navbar
