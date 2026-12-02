import { useState } from "react";
import "../App.css";

function ItemForm() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Title:", title);
    console.log("Location:", location);
    console.log("Description:", description);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Post a Lost Item</h2>

      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="location">Last-Known Location</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default ItemForm;
