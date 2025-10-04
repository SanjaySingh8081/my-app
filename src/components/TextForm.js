// src/components/TextForm.js
import React, { useState } from "react";
import PropTypes from "prop-types";

export default function TextForm({ heading, darkMode }) {
  const [text, setText] = useState("");

  // Handlers
  const handleOnChange = (e) => setText(e.target.value);

  const handleUpClick = () => setText((prev) => prev.toUpperCase());
  const handleLowClick = () => setText((prev) => prev.toLowerCase());
  const handleClear = () => setText("");
  const handleRemoveExtraSpaces = () => setText((t) => t.replace(/\s+/g, " ").trim());

  // Stats
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const readingTime = (0.008 * wordCount).toFixed(2);

  // Styles that adapt to dark mode
  const containerStyle = { color: darkMode ? "#fff" : "#000" };
  const textareaStyle = {
    backgroundColor: darkMode ? "#212529" : "#ffffff",
    color: darkMode ? "#fff" : "#000",
    border: "1px solid",
    borderColor: darkMode ? "#495057" : "#ced4da",
  };

  return (
    <>
      <div className="container my-3" style={containerStyle}>
        <h2>{heading}</h2>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <textarea
              className="form-control"
              id="myBox"
              rows="8"
              value={text}
              onChange={handleOnChange}
              placeholder="Type something here..."
              style={textareaStyle}
            />
          </div>

          {/* Buttons: side-by-side */}
          <div className="mb-3 d-flex flex-wrap">
            <button
              type="button"
              className="btn btn-primary me-2 mb-2"
              onClick={handleUpClick}
              disabled={text.length === 0}
            >
              Convert To UpperCase
            </button>

            <button
              type="button"
              className="btn btn-primary me-2 mb-2"
              onClick={handleLowClick}
              disabled={text.length === 0}
            >
              Convert To LowerCase
            </button>

            <button
              type="button"
              className="btn btn-secondary me-2 mb-2"
              onClick={handleRemoveExtraSpaces}
              disabled={text.length === 0}
            >
              Remove Extra Spaces
            </button>

            <button
              type="button"
              className="btn btn-danger mb-2"
              onClick={handleClear}
              disabled={text.length === 0}
            >
              Clear Text
            </button>
          </div>
        </form>
      </div>

      <div className="container my-3" style={containerStyle}>
        <h2>Your text summary :</h2>
        <p>
          {wordCount} {wordCount === 1 ? "word" : "words"} and {charCount}{" "}
          {charCount === 1 ? "character" : "characters"}
        </p>
        <p>{readingTime} minutes to read</p>

        <h3>Preview</h3>
        <p>{text.length > 0 ? text : "Nothing to preview!"}</p>
      </div>
    </>
  );
}

TextForm.propTypes = {
  heading: PropTypes.string,
  darkMode: PropTypes.bool,
};

TextForm.defaultProps = {
  heading: "Enter your text below",
  darkMode: false,
};
