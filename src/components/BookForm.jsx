
import { useState, useEffect } from "react";
import { Plus, Save, X, RotateCcw } from "lucide-react";

function BookForm({ book, onSaved, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const isEditing = book != null;

    useEffect(() => {
setTitle(book?.title ?? "");
setAuthor(book?.author ?? "");
setPrice(book?.price ?? "");
setErrors({});
setSubmitted(false);
}, [book]);

function validateForm() {
const newErrors = {};
if (!title.trim()) {
newErrors.title = "Title is required.";
}
if (!author.trim()) {
newErrors.author = "Author is required.";
}
if (price.trim() === "") {
newErrors.price = "Price is required.";
} else if (!Number.isFinite(Number(price))) {
newErrors.price = "Enter a valid price.";
} else if (Number(price) < 0) {
newErrors.price = "Price cannot be negative";
}
setErrors(newErrors);
return Object.keys(newErrors).length === 0;
}

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    if (!validateForm()) {
console.log("Error found during form submission.");
return;
    }
    const bookData = {
      title: title.trim(),
      author: author.trim(),
      price: Number(price),
    };

    const url = isEditing
      ? `http://localhost:8080/books/${book.id}`
      : "http://localhost:8080/books";

    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      });

      if (!response.ok) {
        throw new Error("Failed to save book");
      }

    setTitle("");
    setAuthor("");
    setPrice("");
    setErrors({});
    setSubmitted(false);

      if (onSaved) {
        onSaved();
      }
    } catch (error) {
      console.error("Error saving book:", error);
      alert("Unable to save book. Please try again.");
    }
  }

  function handleReset() {
    setTitle("");
    setAuthor("");
    setPrice("");
  }

  function handleCancel(){
    setTitle("");
    setAuthor("");
    setPrice("");
    setErrors({});
    setSubmitted(false);

    if (onCancelEdit){
        onCancelEdit();
    }

  }

  function handleFieldChange(field, value, setter) {
setter(value);
if (submitted) {
setErrors((previous) => ({
...previous,
[field]: undefined,
}));
}
}

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit Book" : "Add New Book"}</h2>

      <div className="form-field">
<label>Title</label>
<input
type="text"
placeholder="e.g. The Hobbit"
value={title}
onChange={(event) => handleFieldChange("title", event.target.value, setTitle)}
className={errors.title ? "input-error" : ""}
aria-invalid={Boolean(errors.title)}
aria-describedby={errors.title ? "title-error" : undefined}
/>
{errors.title && (
<span id="title-error" className="field-error">
{errors.title}
</span>
)}
</div>

     <div className="form-field">
<label>Author</label>
<input
type="text"
placeholder="e.g. J.R.R. Tolkein"
value={author}
onChange={(event) => handleFieldChange("author", event.target.value, setAuthor)}
className={errors.author ? "input-error" : ""}
aria-invalid={Boolean(errors.author)}
aria-describedby={errors.author ? "title-error" : undefined}
/>
{errors.author && (
<span id="author-error" className="field-error">
{errors.author}
</span>
)}
</div>

<div className="form-field">
<label>Price</label>
<input
type="number"
placeholder="14.99"
value={price}
onChange={(event) => handleFieldChange("price", event.target.value, setPrice)}
className={errors.price ? "input-error" : ""}
aria-invalid={Boolean(errors.price)}
aria-describedby={errors.price ? "title-error" : undefined}
/>
{errors.price && (
<span id="price-error" className="field-error">
{errors.price}
</span>
)}
</div>

      <button type="submit">
        {isEditing ? <Save size={18} /> : <Plus size={18} />}
        {isEditing ? "Update Book" : "Add Book"}
      </button>

      <button type="button" onClick={handleReset}>
        <RotateCcw size={18} /> Reset
      </button>

      {isEditing && (
        <button type="button" onClick={handleCancel}>
          <X size={18} /> Cancel
        </button>
      )}
    </form>
  );
}

export default BookForm;
