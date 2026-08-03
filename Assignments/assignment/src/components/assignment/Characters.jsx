import { useEffect, useState } from "react";
import "./characters.css";
import SearchCharacters from "./SearchCharacters";

const URL = "https://rickandmortyapi.com/api/character";

const Characters = () => {
  const [allCharacters, setAllCharacters] = useState([]);
  const [displayCharacters, setDisplayCharacters] = useState();
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState({ status: false, msg: "" });
  const [searchError, setSearchError] = useState({ status: false, msg: "" });

  const fetchCharacters = async (apiUrl) => {
    setLoading(true);

    try {
      const res = await fetch(apiUrl);
      console.log("all response:", res);
      if (res.status === 404) {
        setAllCharacters([]);
        setIsError({ status: true, msg: "No result found" });
      }

      if (!res.ok) {
        throw new Error("Request failed");
      }

      const data = await res.json();
      console.log("data", data);
      setAllCharacters(data.results);
      setDisplayCharacters(data.results);
      setIsError({ status: false, msg: "" });
    } catch (error) {
      setIsError({ status: true, msg: error.message });
    } finally {
      setLoading(false);
    }
  };

  //all characters
  useEffect(() => {
    fetchCharacters(URL);
    console.log("All characters useEffect");
  }, []);

  if (loading) {
    return <h1>Loading....</h1>;
  }

  if (isError.status) {
    return <h2>{isError.msg}</h2>;
  }

  return (
    <div>
      <SearchCharacters
        allCharacters={allCharacters}
        setIsError={setIsError}
        setSearchError={setSearchError}
        setDisplayCharacters={setDisplayCharacters}
        url={URL}
      />
      {searchError.status && <h2>{searchError.msg}</h2>}
      <h3 className="text-center">All Characters</h3>
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Status</th>
            <th>Species</th>
            <th>Gender</th>
            <th>Origin</th>
          </tr>
        </thead>
        <tbody>
          {displayCharacters.map((char) => {
            const { id } = char;
            return (
              <tr key={id}>
                <td>
                  {" "}
                  <img src={char.image} alt={char.name} />
                </td>
                <td>{char.name}</td>
                <td>{char.status}</td>
                <td>{char.species}</td>
                <td>{char.gender}</td>
                <td>{char.origin.name}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Characters;
