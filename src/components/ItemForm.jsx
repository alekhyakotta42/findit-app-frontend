import { useState } from "react";
import "../App.css";


function ItemForm() {
  // Store what the user types into each field
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  // Store error and success messages for user feedback
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Runs when the user clicks the Submit button
  function handleSubmit(event) {
    // Stop the page from refreshing when the form is submitted
    event.preventDefault();

    // .trim() removes extra spaces so typing only spaces counts as empty
    if (!title.trim() || !location.trim() || !description.trim()) {
      setSuccessMessage(""); // Hide any old confirmation message
      setErrorMessage("Please fill out Title, Last-Known Location, and Description.");
      return; // Stop here and do not submit yet
    }

    // Clear any old error message once everything is valid
    setErrorMessage("");

    // Log the entered values to the browser console for now
    console.log("Title:", title.trim());
    console.log("Location:", location.trim());
    console.log("Description:", description.trim());

    // Reset all input fields back to empty strings
    setTitle("");
    setLocation("");
    setDescription("");

    // Show a friendly confirmation message
    setSuccessMessage("Lost item submitted!");
  }

  return (
    // Card wrapper for styling
    <div className="form-card">
      <form onSubmit={handleSubmit}>
        <h2>Post a Lost Item</h2>

        {/* Show error message only when errorMessage has text */}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        {/* Show confirmation message only when successMessage has text */}
        {successMessage && <p className="success-message">{successMessage}</p>}

        {/* Title input */}
        <div>
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => {
              // Update title state as the user types
              setTitle(event.target.value);
              // Clear old messages when the user starts editing again
              if (errorMessage) setErrorMessage("");
              if (successMessage) setSuccessMessage("");
            }}
          />
        </div>

        {/* Last-known location input */}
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

        {/* Description input */}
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

        {/* Submit button triggers handleSubmit on the form */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ItemForm;