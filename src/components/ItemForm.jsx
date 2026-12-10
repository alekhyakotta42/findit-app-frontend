
 import { useState } from "react";
 import  "./ItemForm.css";

const CATEGORY_LABELS = {
  personal_items: "Personal Items",
  bags_and_gear: "Bags & Gear",
  electronics: "Electronics",
  keys_and_cards: "Keys & IDs",
  clothing_and_accessories: "Clothing & Accessories",
  household_and_school: "Household & School",
  other: "Other",
};

function ItemForm({ itemType, onAddItem, onClose }) {
  // Controlled input state for each field
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("other");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  // Changing this key forces the file input element to reset
  const [fileInputKey, setFileInputKey] = useState(0);

  // Feedback message state
  const [errorMessage, setErrorMessage] = useState("");

  // Set heading based on whether the user clicked Lost or Found
  let headingText = "Report a Lost Item";
  if (itemType === "found") {
    headingText = "Report a Found Item";
  }

  // Reset all fields, clear errors, and reset the file input
  function handleClear() {
    setTitle("");
    setCategory("other");
    setLocation("");
    setDescription("");
    setImage("");
    setErrorMessage("");
    setFileInputKey(function (currentKey) {
      return currentKey + 1;
    });
  }

  // Create a temporary preview URL when a photo is chosen
  function handleImageChange(event) {
    const chosenFile = event.target.files[0];

    if (errorMessage) {
      setErrorMessage("");
    }

    if (!chosenFile) {
      setImage("");
      return;
    }

    const previewUrl = URL.createObjectURL(chosenFile);
    setImage(previewUrl);
  }

  // Validate inputs and pass the new item back up to App.jsx
  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanLocation = location.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanLocation || !cleanDescription) {
      setErrorMessage(
        "Please enter a Title, Last-Known Location, and Description."
      );
      return;
    }

    setErrorMessage("");

    let currentType = "lost";
    if (itemType === "found") {
      currentType = "found";
    }

    const newItem = {
      id: Date.now(),
      type: currentType,
      title: cleanTitle,
      category: category,
      location: cleanLocation,
      description: cleanDescription,
      image: image,
    };

    if (onAddItem) {
      onAddItem(newItem);
    }

    handleClear();

    if (onClose) {
      onClose();
    }
  }

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit}>
        <h2>{headingText}</h2>

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={function (event) {
              setTitle(event.target.value);
              if (errorMessage) {
                setErrorMessage("");
              }
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            value={category}
            onChange={function (event) {
              setCategory(event.target.value);
              if (errorMessage) {
                setErrorMessage("");
              }
            }}
          >
            <option value="personal_items">{CATEGORY_LABELS.personal_items}</option>
            <option value="bags_and_gear">{CATEGORY_LABELS.bags_and_gear}</option>
            <option value="electronics">{CATEGORY_LABELS.electronics}</option>
            <option value="keys_and_cards">{CATEGORY_LABELS.keys_and_cards}</option>
            <option value="clothing_and_accessories">
              {CATEGORY_LABELS.clothing_and_accessories}
            </option>
            <option value="household_and_school">
              {CATEGORY_LABELS.household_and_school}
            </option>
            <option value="other">{CATEGORY_LABELS.other}</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Last-Known Location *</label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={function (event) {
              setLocation(event.target.value);
              if (errorMessage) {
                setErrorMessage("");
              }
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            value={description}
            onChange={function (event) {
              setDescription(event.target.value);
              if (errorMessage) {
                setErrorMessage("");
              }
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="image">Image (Optional)</label>
          <input
            key={fileInputKey}
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {image && (
          <div className="preview-wrapper">
            <img
              src={image}
              alt="Selected item preview"
              className="form-image-preview"
            />
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Submit
          </button>

          <button
            type="button"
            className="clear-btn"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default ItemForm;   

   
       