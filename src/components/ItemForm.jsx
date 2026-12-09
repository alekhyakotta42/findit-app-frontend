import { useState } from "react";
import "../App.css";

function ItemForm({ itemType, onAddItem, onClose }) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const headingText =
    itemType === "found" ? "Report a Found Item" : "Report a Lost Item";

  function handleImageChange(event) {
    const file = event.target.files[0];

    if (errorMessage) setErrorMessage("");
    if (successMessage) setSuccessMessage("");

    if (!file) {
      setImage("");
      return;
    }

    setImage(URL.createObjectURL(file));
  }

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

    const newItem = {
      id: Date.now(),
      type: itemType || "lost",
      title: title.trim(),
      location: location.trim(),
      description: description.trim(),
      image: image,
    };

    if (onAddItem) {
      onAddItem(newItem);
    }

    setTitle("");
    setLocation("");
    setDescription("");
    setImage("");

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

        <div>
          <label htmlFor="image">Image</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {image && (
          <div>
            <img
              src={image}
              alt="Selected item preview"
              className="form-image-preview"
            />
          </div>
        )}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ItemForm;