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

  // Reset to page 1 if transactions change
  useEffect(() => {
    setCurrentPage(1);
  }, [transactions]);

  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE);

  const currentTransactions = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return transactions.slice(start, end);
  }, [transactions, currentPage]);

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
      <h3 className="list-title">Transactions</h3>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : transactions.length === 0 ? (
        <p className="muted">No transactions yet.</p>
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
                  {/* Left Info */}
                  <div className="transaction-info">
                    <span className="transaction-text">
                      {t.text}
                    </span>

                    <small className="transaction-date">
                      {new Date(t.createdAt).toLocaleDateString("en-IN")}
                    </small>
                  </div>

                  {/* Right Side */}
                  <div className="transaction-right">
                    <span className="transaction-amount">
                      {isIncome ? "+" : "-"}
                      {formatINR(t.amount)}
                    </span>

                    <div className="actions">
                      {onEdit && (
                        <button
                          type="button"
                          className="btn-edit"
                          onClick={() => onEdit(t)}
                          title="Edit"
                        >
                          🖍
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => onDelete(t._id)}
                        title="Delete"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Pagination Controls */}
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