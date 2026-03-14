import React, { useState, useEffect } from "react";
import List from "./2_List";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const getLocalStorage = () => {
  let items = localStorage.getItem("items");

  if (items) {
    return JSON.parse(localStorage.getItem("items"));
  } else {
    return [];
  }
};

const P3_ToDo_List_App = () => {
  const [text, setText] = useState("");
  // const [items, setItems] = useState([]);
  const [items, setItems] = useState(getLocalStorage());
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text) {
      // Alert
      toast.error("There is no text in the input.");
    } else {
      const newItem = {
        text: text,
        id: new Date().getTime().toString(),
      };

      setItems([newItem, ...items]); // Using Spread Operator for appending any New Item into existing list of Items
      //console.log(items);
      setText("");
      setIsEditing(false);
      toast.success("New item added successfully.");
    }
  };

  // Edit function
  const handleEdit = (id) => {
    setIsEditing(true);
    const editingItem = items.find((item) => item.id === id);
    setItems(items.filter((item) => item.id !== id));
    setText(editingItem.text);
    toast.info("Editing selected item.");
  };

  // Delete function
  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
    alert("Do you really want to delete this Item.?");
    toast.info("Item deleted successfully.");
  };

  // To Clear List
  const handleClearList = () => {
    setItems([]);
    alert("Are you sure to clear ToDo List.?");
    toast.info("ToDo List is cleared successfully.!");
  };

  // useEffect Hook ~ used for Local Storage
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  return (
    <div>
      <ToastContainer theme="colored" />
      <div className="todo-container">
        <h3 className="title">Project 3 - ToDo List App</h3>
        <form autoComplete="off" onSubmit={handleSubmit}>
          <div>
            <label className="todo-label" htmlFor="todo-item">
              Add a ToDo item
            </label>
            <input
              type="text"
              name="todo-item"
              id="todo-item"
              value={text}
              placeholder="Enter ToDo Task here"
              required
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          {/* {isEditing?<button type="submit" onClick={handleSubmit}>Add edited ToDo Item</button> 
                : <button className="todo-button" type="submit" onClick={handleSubmit}>+ Add ToDo Item</button>} */}

          <button className="todo-button" type="submit" onClick={handleSubmit}>
            {isEditing ? "+ Add Edited ToDo Item" : "+ Add ToDo Item"}
          </button>
        </form>
        <button onClick={handleClearList}>Clear List</button>
        <List
          items={items}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default P3_ToDo_List_App;
