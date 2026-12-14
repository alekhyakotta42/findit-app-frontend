import { useState } from "react";
import "./ItemForm.css";

const CATEGORY_LABELS = {
  personal_items: "Personal Items",
  bags_and_gear: "Bags & Gear",
  electronics: "Electronics",
  keys_and_cards: "Keys & IDs",
  clothing_and_accessories: "Clothing & Accessories",
  household_and_school: "Household & School",
  other: "Other",
};

function ItemForm({ itemType, onAddItem, onGoToListings, onClose }) {
  // Store each value entered in the report form.
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("other");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  // Changing this key forces the file input to clear after submit/reset
  const [fileInputKey, setFileInputKey] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  // Switch form heading between Lost and Found
  let headingText = "Report a Lost Item";
  if (itemType === "found") {
    headingText = "Report a Found Item";
  }

  function handleClear() {
    // Clear every field and reset the file input.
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

  // Make a preview for the selected photo.
  function handleImageChange(event) {
    // Preview the selected photo in the form.
    const chosenFile = event.target.files[0];

    if (errorMessage) {
      setErrorMessage("");
    }

    if (!chosenFile) {
      setImage("");
      return;
    }

    const reader = new FileReader();
    // Turn the photo into text so it can be saved in the browser.
    reader.onload = function () {
      setImage(reader.result);
    };
    reader.readAsDataURL(chosenFile);
  }

  // Validate fields, save the new item, and open Listings
  function handleSubmit(event) {
    // Check required fields, create the item, and open Listings.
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

    // Go to Listings page if provided; otherwise fall back to onClose
    if (onGoToListings) {
      onGoToListings();
    } else if (onClose) {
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