import './App.css';
import { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import Login from './components/Login';
import ExpenseList from './components/ExpenseList';
import Register from './components/Register';

function App() {
    const [expenses, setExpenses] = useState([]);

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

    const [showRegister, setShowRegister] = useState(false);
    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    const handleUnauthorized = () => {
        localStorage.removeItem("token");
        setExpenses([]);
        setIsLoggedIn(false);
        setShowRegister(false);
    };

    const getExpenses = async () => {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/expenses`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        if (response.status === 401) {
            handleUnauthorized();
            return;
        }

        const data = await response.json();

        setExpenses(data);
    };

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            getExpenses();
        }
    }, []);

    const handleExpenseDeleted = (deletedId) => {
        setExpenses((prevExpenses) =>
            prevExpenses.filter(
                (expense) => expense._id !== deletedId
            )
        );
    };

    const handleExpenseCreated = (newExpense) => {
        setExpenses((prevExpenses) => [
            ...prevExpenses,
            newExpense
        ]);
    };

    const handleExpenseUpdated = (updatedExpense) => {
        setExpenses((prevExpenses) =>
            prevExpenses.map((expense) =>
                expense._id === updatedExpense._id
                    ? updatedExpense
                    : expense
            )
        );
    };

    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
        getExpenses();
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        setExpenses([]);
        setIsLoggedIn(false);
        setShowRegister(false);
    };

    return (
        <div className="app">

            <header className="app-header">

                <h1>Expense Tracker</h1>

                {!isLoggedIn && (
                    <>
                        {showRegister ? (
                            <Register
                                onShowLogin={() =>
                                    setShowRegister(false)
                                }
                            />
                        ) : (
                            <Login
                                onLoginSuccess={
                                    handleLoginSuccess
                                }
                                onShowRegister={() =>
                                    setShowRegister(true)
                                }
                            />
                        )}
                    </>
                )}

                {isLoggedIn && (
                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                )}

            </header>

            {isLoggedIn && (
                <main className="main-content">
                  <div className="summary-container">

                      <section className="summary-card total-expenses">
                          <h2>Total Expenses</h2>
                          <p>₹{totalExpenses}</p>
                      </section>

                      <section className="summary-card expense-count">
                          <h2>Total Transactions</h2>
                          <p>{expenses.length}</p>
                      </section>

                  </div>

                    <section className="expense-form-section">

                        <ExpenseForm
                            onExpenseCreated={
                                handleExpenseCreated
                            }
                        />

                    </section>

                    <section className="expense-list-section">

                        <ExpenseList
                            expenses={expenses}
                            onExpenseDeleted={
                                handleExpenseDeleted
                            }
                            onExpenseUpdated={
                                handleExpenseUpdated
                            }
                        />

                    </section>

                </main>
            )}

        </div>
    );
}

export default App;