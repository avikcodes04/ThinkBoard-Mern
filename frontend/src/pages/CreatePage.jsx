import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeftIcon } from "lucide-react"
import { toast } from "react-hot-toast"
import axios from "axios"

const CreatePage = () => {
    const [title,setTitle]=useState("")
    const [content,setContent]=useState("")
    const [loading,setLoading]=useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
      e.preventDefault();

       console.log(title,content)
       if(!title.trim() || !content.trim()){
        toast.error("Please fill all fields");
        return;
       }

       setLoading(true);
       try {
        await axios.post("http://localhost:5001/api/notes",{title,content})
        toast.success("Note created successfully");
        console.log("success")
        setTitle("")
        setContent("")
        setLoading(false)
        navigate("/")
       } catch (error) {
        toast.error("Failed to create note");
        console.log("error")
        if(error.response.status === 429){
          toast.error("Rate limited");
        }
        setLoading(false)
        
       }

    }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link to="/" className="btn btn-ghost mb-6 p-4 rounded-full hover:bg-[#9b94f4] font-outfit" style={{ fontFamily: 'Outfit, sans-serif' }}>
        <ArrowLeftIcon className="w-5 h-5"/>
        <span>Back to Home</span>
        </Link>


        <div className="card bg-base-300 p-6">
          <div className="card-body">
            <h2 className="card-title text-2xl font-bold font-outfit" style={{ fontFamily: 'Outfit, sans-serif' }}>Create New Note</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="font-outfit" style={{ fontFamily: 'Outfit, sans-serif' }}>Title</span>
                </label>
                <input
                 type="text"
                 placeholder="Note Title"
                 className="input input-bordered w-full font-outfit p-4 mt-2"
                 style={{ fontFamily: 'Outfit, sans-serif' }}
                 value={title}
                 onChange={(e)=>setTitle(e.target.value)}
                 required
                 />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="font-outfit" style={{ fontFamily: 'Outfit, sans-serif' }}>Content</span>
                </label>
                <textarea
                 placeholder="Note Content"
                 className="textarea textarea-bordered w-full h-32 font-outfit resize-none p-4 mt-2"
                 style={{ fontFamily: 'Outfit, sans-serif' }}
                 value={content}
                 onChange={(e)=>setContent(e.target.value)}
                 required
                 />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full font-outfit"
                style={{ fontFamily: 'Outfit, sans-serif' }}
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Note"}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  )
}

export default CreatePage
