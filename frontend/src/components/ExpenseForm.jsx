import { useState } from "react";

function ExpenseForm({ onExpenseCreated }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const createExpense = async () => {

        // Clear previous error
        setError("");

        // Validation
        if (!title.trim()) {
            setError("Please enter an expense title.");
            return;
        }

        if (!amount || Number(amount) <= 0) {
            setError("Please enter an amount greater than 0.");
            return;
        }

        if (!category.trim()) {
            setError("Please enter an expense category.");
            return;
        }
        setLoading(true);

        const token = localStorage.getItem("token");

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/expenses`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: title.trim(),
                    amount: amount,
                    category: category.trim()
                })
            }
        );

        const data = await response.json();
        setLoading(false);

        if (response.ok) {
            onExpenseCreated(data);

            setTitle("");
            setAmount("");
            setCategory("");
        } else {
            setError(data.message);
        }
    };

    return (
        <div className="expense-form">

            <h2>Add Expense</h2>

            <div className="form-group">
                <label>Title</label>

                <input
                    type="text"
                    placeholder="Enter expense title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Amount</label>

                <input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Category</label>

                <input
                    type="text"
                    placeholder="Food, Travel, Shopping..."
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
            </div>

            <button
                className="add-expense-button"
                onClick={createExpense}
                disabled={loading}
            >
                {loading ? "Adding..." : "Add Expense"}
            </button>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

        </div>
    );
}

export default ExpenseForm;
