import { useSearchParams } from "react-router-dom";
import { useFetch } from "../hooks/UseFetch";
import { Card } from "../component";
import { PageNotFound } from "./PageNotFound";
import {useTitle} from "../hooks/UseTitle";

export const Search = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q");
  const { data: movies } = useFetch(apiPath, queryTerm);
useTitle(`Search Result for ${queryTerm}`);



  return (
    <main>
      <section className="py-7">
        <p className="text-3xl text-gray-700 dark:text-white">
          {movies.length === 0
            ? `No result found for '${queryTerm}'`
            : `Results for '${queryTerm}'`}
        </p>

        {movies.length === 0 && <PageNotFound />}
      </section>

      <section className="max-w-7xl mx-auto py-7">
        <div className="flex justify-start flex-wrap">
          {movies.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
};
