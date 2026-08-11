import { useState } from "react";

function ExpenseList({
    expenses,
    onExpenseDeleted,
    onExpenseUpdated
}) {
    const [error, setError] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editAmount, setEditAmount] = useState("");
    const [editCategory, setEditCategory] = useState("");

    // DELETE
    const deleteExpense = async (id) => {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/expenses/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (response.ok) {
            onExpenseDeleted(id);
        } else {
            setError(data.message);
        }
    };

    // START EDIT
    const startEdit = (expense) => {
        setEditingId(expense._id);
        setEditTitle(expense.title);
        setEditAmount(expense.amount);
        setEditCategory(expense.category);
        setError("");
    };

    // SAVE EDIT
    const saveEdit = async () => {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/expenses/${editingId}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: editTitle,
                    amount: editAmount,
                    category: editCategory
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            onExpenseUpdated(data);

            // Exit edit mode
            setEditingId(null);
        } else {
            setError(data.message);
        }
    };

    // CANCEL EDIT
    const cancelEdit = () => {
        setEditingId(null);
    };

    const expenseList = expenses.map((expense) => (
        <div className="expense-card" key={expense._id}>

            {editingId === expense._id ? (

                // EDIT MODE
                <div className="edit-form">

                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) =>
                            setEditTitle(e.target.value)
                        }
                    />

                    <input
                        type="number"
                        value={editAmount}
                        onChange={(e) =>
                            setEditAmount(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        value={editCategory}
                        onChange={(e) =>
                            setEditCategory(e.target.value)
                        }
                    />

                    <div className="expense-actions">

                        <button
                            className="save-button"
                            onClick={saveEdit}
                        >
                            Save
                        </button>

                        <button
                            className="cancel-button"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </button>

                    </div>
                </div>

            ) : (

                // NORMAL MODE
                <>
                    <h3>{expense.title}</h3>

                    <p>
                        <strong>Amount:</strong> ₹{expense.amount}
                    </p>

                    <p>
                        <strong>Category:</strong>{" "}
                        {expense.category}
                    </p>

                    <div className="expense-actions">

                        <button
                            className="edit-button"
                            onClick={() => startEdit(expense)}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-button"
                            onClick={() =>
                                deleteExpense(expense._id)
                            }
                        >
                            Delete
                        </button>

                    </div>
                </>
            )}

        </div>
    ));

    return (
        <div className="expense-list">

            <h2>My Expenses</h2>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            <div className="expense-grid">
                {expenseList}
            </div>

        </div>
    );
}

export default ExpenseList; 