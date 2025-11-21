import {Routes,Route} from "react-router-dom";
import { MovieDetail, Movielist, PageNotFound, Search } from "../pages/index";

 const AllRoutes = () => {
  return (
    <div className="dark:bg-slate-800">
        <Routes>
            <Route path="/" element={<Movielist  apiPath="movie/now_playing" title="Home"/>} />
            <Route path="/movie/:id" element={<MovieDetail  apiPath="movie/movie_id"/>} />
            <Route path="movies/popular" element={<Movielist  apiPath="movie/popular"  title="Popular"/>} />
            <Route path="movies/top" element={<Movielist   apiPath="movie/top_rated" title="Top Rated"/>} />
            <Route path="movies/upcoming" element={<Movielist  apiPath="movie/upcoming" title="Upcoming"/>} />
            <Route path="/search" element={<Search  apiPath="search/movie"/>} />
            <Route path="*" element={<PageNotFound  />} />   
        </Routes>
    </div>
  )
}

export default AllRoutes;