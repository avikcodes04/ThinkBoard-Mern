import { Link } from "react-router-dom";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import { toast } from "react-hot-toast";

const NoteCard =({note,setNotes})=>{

    const deleteNote = async (e,id) => {
        e.preventDefault();
       if(!window.confirm("Are you sure you want to delete this note?")) return;
       try {
        await api.delete(`/notes/${id}`)
        setNotes((prevNotes)=>prevNotes.filter(note=>note._id !== id))
        toast.success("Note deleted successfully")
       } catch (error) {
        toast.error("Failed to delete note")
        console.log(error)
       }
    
    };
    return <Link to={`/note/${note._id}`}
    className="card bg-base-300 hover:shadow-lg transition-all duration-300 ease-in-out border-t-4 border-solid border-[#736be3]"

    >

        <div className="card-body hover:bg-[#4d4b61] p-4">
            <h2 className="card-title text-xl font-bold">{note.title}</h2>
            <p className="text-base-content/70 line-clamp-3 text-base">{note.content}</p>
            <div className="card-actions justify-between items-start mt-4">
                <span className="text-sm text-gray-500 font-outfit">
                    {formatDate(new Date(note.createdAt))}
                </span>
                <div className="flex items-center gap-2">
                    <PenSquareIcon className="w-5 h-5" />
                    <button className="btn btn-sm btn-ghost btn-error bg-[#e63a3a] p-1 " onClick={(e)=>deleteNote(e,note._id)}>
                        <Trash2Icon className="w-5 h-5" />
                    </button>

                </div>
            </div>
        </div>
    </Link>
}
export default NoteCard