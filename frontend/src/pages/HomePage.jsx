import { useEffect, useState } from 'react';
import RateLimitedUI from '../components/RateLimitedUI.jsx'; // <-- add this import (match file/name)

import Navbar from '../components/Navbar.jsx';
import NoteCard from '../components/NoteCard.jsx';

import api from "../lib/axios";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited]=useState(false);
  const [notes,setNotes]=useState([]);
  const [loading,setloading]=useState(true);

  useEffect(()=>{
  
    const fetchNotes= async ()=>{
      try {
        const res = await api.get("/notes")
        console.log(res.data)
        setNotes(res.data)
        setloading(false)
      } catch (error) {
        console.log(error)
        setIsRateLimited(true);
        setloading(false)
      }
    };
    fetchNotes();
  },[])
  return (
      <div className='min-h-screen'>
       
        {isRateLimited && <RateLimitedUI/>}
        <div className='max-w-6xl mx-auto p-4 mt-6'>
          {loading && <div className='text-center text-primary py-10'>Loading...</div>}
            {notes.length === 0 && !loading && !isRateLimited && (
              <div className='text-center text-primary font-Outfit font-extrabold py-10 text-2xl'>No notes found</div>
            )}
          {notes.length > 0 && !isRateLimited && (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {notes.map(note=>(
                <NoteCard key={note._id} note={note} setNotes={setNotes}/>
              ))}

            </div>
          )}

        </div>
      </div>
  )
}

export default HomePage;
