import { useState, useMemo, useEffect } from "react";

function TransactionList({
  transactions,
  loading,
  formatINR,
  onDelete,
  onEdit,
}) {
  const ITEMS_PER_PAGE = 4;

  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("all"); // all | income | expense

  // Reset page when transactions or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [transactions, filter]);

  // ✅ Filtered transactions
  const filteredTransactions = useMemo(() => {
    if (filter === "income") {
      return transactions.filter((t) => t.amount > 0);
    }
    if (filter === "expense") {
      return transactions.filter((t) => t.amount < 0);
    }
    return transactions;
  }, [transactions, filter]);

  const totalPages = Math.ceil(
    filteredTransactions.length / ITEMS_PER_PAGE
  );

  const currentTransactions = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredTransactions.slice(start, end);
  }, [filteredTransactions, currentPage]);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <section className="list-section">
      <div className="list-header">
        <h3 className="list-title">Transactions</h3>

        {/* ✅ Filter Buttons */}
        <div className="filter-buttons">
          <button
            className={filter === "all" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "income" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("income")}
          >
            Income
          </button>

          <button
            className={
              filter === "expense" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFilter("expense")}
          >
            Expense
          </button>
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : filteredTransactions.length === 0 ? (
        <p className="muted">No transactions found.</p>
      ) : (
        <>
          <ul className="transaction-list">
            {currentTransactions.map((t) => {
              const isIncome = t.amount >= 0;

              return (
                <li
                  key={t._id}
                  className={`transaction-item ${
                    isIncome ? "income" : "expense"
                  }`}
                >
                  <div className="transaction-info">
                    <span className="transaction-text">{t.text}</span>

                    <small className="transaction-date">
                      {new Date(t.createdAt).toLocaleDateString("en-IN")}
                    </small>
                  </div>

                  <div className="transaction-right">
                    <span className="transaction-amount">
                      {isIncome ? "+" : "-"}
                      {formatINR(Math.abs(t.amount))}
                    </span>

                    <div className="actions">
                      {onEdit && (
                        <button
                          type="button"
                          className="btn-edit"
                          onClick={() => onEdit(t)}
                        >
                          🖍
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => onDelete(t._id)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="btn-logout"
              >
                Prev
              </button>

              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="btn-logout"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default TransactionList;