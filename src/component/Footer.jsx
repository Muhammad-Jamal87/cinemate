import { Link } from "react-router-dom"


export const Footer = () => {
  return (
    
      

<footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-4">
    <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
      <span className="text-sm text-body sm:text-center">© 2030 <Link to="/" className="hover:underline">cineMate™</Link>. All Rights Reserved.
    </span>
    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
        <li>
            <a href="https://www.facebook.com/skyopstech" target="_blank" className="hover:underline me-4 md:me-6">Facebook</a>
        </li>
        <li>
            <a href="https://www.linkedin.com/company/93127551/admin/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BmJEjqDCdT%2BWLGwg8ypii8Q%3D%3D" target="_blank" className="hover:underline me-4 md:me-6">Linkedin</a>
        </li>
        <li>
            <a href="https://youtube.com/@skyopstech?si=CHCvWZI5_54-nV8N" target="_blank" rel="norefferrer" className="hover:underline me-4 md:me-6">YouTube</a>
        </li>
        
    </ul>
    </div>
</footer>


  )
}
