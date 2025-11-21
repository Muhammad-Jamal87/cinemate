import{ useFetch } from "../hooks/UseFetch"
import { Card } from "../component" 
import { useEffect } from "react"
import { useTitle } from "../hooks/UseTitle"


export const Movielist = ({apiPath , title}) => {
 const{data:movies} = useFetch(apiPath)
  useTitle(`${title}`);
  


  return (
    
  <main>
    <section className="max-w-7xl mx-auto py-7">
      <div className="flex justify-start flex-wrap">
       {movies.map((movie)=>(
         <Card key={movie.id} movie={movie} />
      ))}
</div>
    </section>
    </main>
  )
}
