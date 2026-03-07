import React from "react";
import { useRecoilCallback, useRecoilState, useRecoilValue } from "recoil";
import {
  searchMenuAtom,
  sortTypeMenuAtom,
  sortDirectionMenuAtom,
  doubleCount,
  counterState
} from "../recoil/atom";

const Menu = () => {
  const sortOptions = [
    { label: "Name", value: "name" },
    { label: "Rating", value: "rating" },
    { label: "Calories", value: "caloriesPerServing" },
    { label: "Cook Time", value: "cookTimeMinutes" },
  ];
  const [search, setSearch] = useRecoilState(searchMenuAtom);
  const [sortType, setSortType] = useRecoilState(sortTypeMenuAtom);
  const [sortDir, setSortDir] = useRecoilState(sortDirectionMenuAtom);
  const [count, setCount] = useRecoilState(counterState);
  const double = useRecoilValue(doubleCount);

  function CartInfoDebug() {

    const logCountItems = useRecoilCallback(
      ({ snapshot }) =>
        () => {
          const count = snapshot.getLoadable(counterState);
          console.log("Items in cart: ", count.contents);
          console.log("Items doubled in cart: ", double);
        },
      [doubleCount],
    );

    return (
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button style={buttonStyle} onClick={logCountItems}>
          Log Count Items
        </button>
        <span style={{ fontSize: "1.1rem", color: "#333" }}>
          OG Count Items: {count}{" "}
        </span>
      </div>
    );
  }

  const containerStyle = {
    padding: "20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    textAlign: "center",
  };

  const controlsStyle = {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: "15px",
  };

  const inputStyle = {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    width: "250px",
    outline: "none",
  };

  const selectStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    cursor: "pointer",
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ margin: 0, color: "#333", fontFamily: "sans-serif" }}>
        Recoil Recipes
      </h1>

      <div style={controlsStyle}>
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        {/* Sorting Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <label style={{ fontSize: "0.9rem", color: "#666" }}>Sort By:</label>
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            style={selectStyle}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Asc/Desc Toggle */}
        <button
          onClick={() => setSortDir(sortDir === "asc" ? "desc" : "asc")}
          style={buttonStyle}
        >
          {sortDir === "asc" ? "↑ Ascending" : "↓ Descending"}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "20px"}}>
          {/* Double Count Button and Display */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => setCount(count * 2)} style={buttonStyle}>
              Double Count
            </button>
            <span style={{ fontSize: "1.1rem", color: "#333" }}>
              Doubled: {double}
            </span>
          </div>

          <CartInfoDebug />
        </div>
      </div>
    </div>
  );
};

export default Menu;
