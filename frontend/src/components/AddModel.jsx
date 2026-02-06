import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function AddModel() {
  const [data, setData] = useState([]);
  const [amount, setAmount] = useState(0);
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("6981b203b22025f3963564e8");
  const [allCategory, setAllCategory] = useState([]);
  const [catTitle, setCatTitle] = useState("Food & Dinning");
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  const editData = localStorage.getItem("editData");
  const parsedData = editData ? JSON.parse(editData) : null;

  /* -------------------- EDIT MODE -------------------- */
  useEffect(() => {
    if (parsedData) {
      setAmount(parsedData.amount);
      setCategory(parsedData.category._id);
      setCatTitle(parsedData.category.title);
      setDate(parsedData.date);
      setDesc(parsedData.description);
    }
  }, []);

  /* -------------------- FETCH EXPENSE (OPTIONAL) -------------------- */
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:8080/expense/get");
      setData(res?.data);
    };
    fetchData();
  }, []);

  /* -------------------- FETCH CATEGORY -------------------- */
  const getCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/category/get");
      setAllCategory(res?.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  /* -------------------- CATEGORY CHANGE -------------------- */
  const handleCategory = (e) => {
    const selectedId = e.target.value;
    setCategory(selectedId);

    const selectedCategory = allCategory.find(
      (cat) => cat._id === selectedId
    );

    if (selectedCategory) {
      setCatTitle(selectedCategory.title);
    }
  };

  /* -------------------- SUBMIT -------------------- */
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!amount || !desc || !date) {
      alert("Please provide all details.");
      return;
    }

    try {
      const payload = {
        amount,
        description: desc,
        category,
        date,
      };

      if (parsedData) {
        await axios.put(
          `http://localhost:8080/expense/update/${parsedData._id}`,
          payload
        );
        localStorage.removeItem("editData");
      } else {
        await axios.post(
          "http://localhost:8080/expense/create",
          payload
        );
      }

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  /* -------------------- CANCEL -------------------- */
  const handleCancel = (event) => {
    event.preventDefault();
    navigate("/");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md">
      <div className="border border-gray-300 p-5 rounded-xl bg-white w-[400px]">
        <h1 className="font-bold mb-3">
          {parsedData ? "Update Expense" : "Add New Expense"}
        </h1>

        <form className="flex flex-col gap-5">
          {/* Amount */}
          <div className="flex flex-col text-[14px]">
            <label className="font-bold">Amount ($)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="bg-gray-100 p-2 rounded-md"
              placeholder="0.00"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col text-[14px]">
            <label className="font-bold">Description</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="bg-gray-100 p-2 rounded-md"
              placeholder="Enter expense description..."
            />
          </div>

          {/* Category */}
          <div className="flex flex-col text-[14px]">
            <label className="font-bold">Category</label>
            <select
              value={category}
              onChange={handleCategory}
              className="bg-gray-200 text-[14px] px-2 py-2 rounded-md"
            >
              {allCategory.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="flex flex-col text-[14px]">
            <label className="font-bold">Date</label>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              className="bg-gray-100 p-2 rounded-md"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 text-[14px]">
            <button
              onClick={handleSubmit}
              className="bg-black text-white px-10 py-2 rounded-md w-full"
            >
              {parsedData ? "Update Expense" : "Add Expense"}
            </button>
            <button
              onClick={handleCancel}
              className="px-10 py-2 border border-gray-300 rounded-md w-full hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddModel;
