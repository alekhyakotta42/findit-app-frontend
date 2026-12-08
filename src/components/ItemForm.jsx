import { useState } from "react";
import "../App.css";

function ItemForm({ itemType, onClose }) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const headingText =
    itemType === "found" ? "Report a Found Item" : "Report a Lost Item";

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !location.trim() || !description.trim()) {
      setSuccessMessage("");
      setErrorMessage(
        "Please fill out Title, Last-Known Location, and Description."
      );
      return;
    }

    setErrorMessage("");

    console.log("Form type:", itemType || "lost");
    console.log("Title:", title.trim());
    console.log("Location:", location.trim());
    console.log("Description:", description.trim());

    setTitle("");
    setLocation("");
    setDescription("");

    setSuccessMessage(
      itemType === "found" ? "Found item submitted!" : "Lost item submitted!"
    );

    if (onClose) {
      onClose();
    }
  }

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit}>
        <h2>{headingText}</h2>

        {errorMessage && <p className="error-message">{errorMessage}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}

        <div>
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (errorMessage) setErrorMessage("");
              if (successMessage) setSuccessMessage("");
            }}
          />
        </div>

        <div>
          <label htmlFor="location">Last-Known Location *</label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={(event) => {
              setLocation(event.target.value);
              if (errorMessage) setErrorMessage("");
              if (successMessage) setSuccessMessage("");
            }}
          />
        </div>

        <div>
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              if (errorMessage) setErrorMessage("");
              if (successMessage) setSuccessMessage("");
            }}
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ItemForm;