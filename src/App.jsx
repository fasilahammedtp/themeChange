import { useEffect, useState } from "react";

function App() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes.slice(0, 10));
      });
  }, []); 

  return (
    <div>
      {quotes.map((item) => (
        <h1 key={item.id}>{item.quote}</h1>
      ))}
    </div>
  );
}

export default App;
