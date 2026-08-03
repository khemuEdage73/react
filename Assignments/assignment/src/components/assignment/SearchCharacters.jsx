import {useState, useEffect} from 'react'

const SearchCharacters = ({allCharacters, setSearchError, setIsError, setDisplayCharacters}) => {
     const [search, setSearch] = useState("");
     const [searchLoading, setSearchLoading] = useState(false);

     const searchCharacters = async(name) =>{
             
        try {
            setSearchLoading(true)
            const res = await fetch(`https://rickandmortyapi.com/api/character/?name=${name}`)
             console.log("search response", res)
            if(res.status === 404){
                setDisplayCharacters([]);
                setSearchError({status: true, msg:"No results Found"});
                return;
            }

            if(!res.ok){
                throw new Error("Request Failed");
            }

             const data = await res.json();
             setDisplayCharacters(data.results)
             setIsError({status:false, msg:""})
             setSearchLoading(false);

        } catch (error) {
            setIsError({status:true, msg:error.message})
        }finally{
            setSearchLoading(false)
        }
     }

    // search
   useEffect(() =>{
    if(!search.trim()){
        setIsError({status:false, msg:"",})
        setSearchError({status:false, msg:""})
        setDisplayCharacters(allCharacters);
       
        return;
    }
   console.log("search useEffect")
    const timer = setTimeout(() =>{
        searchCharacters(search)
    }, 1000)

    return () => clearTimeout(timer)

  },[search, allCharacters]);


  return (
    <div>
       <input
        type="text"
        placeholder="Search character..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    {searchLoading && <p>Searching...</p>}
    </div>
  )
}

export default SearchCharacters

