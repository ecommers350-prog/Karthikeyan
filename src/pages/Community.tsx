import { useEffect, useState } from "react"
import { Loader2Icon } from "lucide-react"


const Community = () => {
  const [projects, setProjects] = useState<[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProjects = async () => {
    setTimeout(()=> {
      setProjects([]);
      setLoading(false)
    }, 3000)
  }

  useEffect (()=>{
    fetchProjects()
  }, [])
  return loading ? (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2Icon className="size-7 animate-spin text-indigo-400" />
    </div>
  ) : (
    <div className="min-h-screen text-white p-6 md:p-12 my-28">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl  font-semibold mb-4">Community</h1>
          <p className="text-gray-400">See what other are creating with UGC.ai</p>
        </header>

        {/* project listing */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          
        </div>
      </div>
    </div>
  )
}

export default Community
