import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section>
        <h1>Welcome to RecordShelf</h1>
        <p>Manage your music collection effortlessly.</p>
      </section>
    </>
  );
}

export default App;
