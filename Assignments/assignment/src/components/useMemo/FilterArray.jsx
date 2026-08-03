import  {useState, useMemo} from 'react'


const items = Array.from({length: 5000}, (_, index)=>`Item ${index + 1}`);

const FilterArray = () => {
    const [dark, setDark] = useState(false)
    const [search, setSearch] = useState("");

    

    const filteredItems = useMemo(()=>(
        console.log("filtering items...."),
     items.filter((item)=> item.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
    ),[search]) 

    const theme = {
        backgroundColor : dark ? "#000" : "#fff",
        color: dark ? "#fff" : "#000",
        padding: "1rem" 
    }
  return (
    <div style={theme}>
      <button onClick={()=> setDark(!dark)}>Toggle Theme</button>

      <input type="text"
       value={search}
       onChange={(e)=> setSearch(e.target.value)} />

       <h3>{filteredItems.length}</h3>

       <ul>
        {filteredItems.map((item) =>(
           <li key={item}>item</li>
        ))}
       </ul>

    </div>
  )
}

export default FilterArray
