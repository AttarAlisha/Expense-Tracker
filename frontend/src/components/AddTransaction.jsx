function AddTransaction({
  text,
  amount,
  type,
  onTextChange,
  onAmountChange,
  onTypeChange,
  onSubmit,
  editing,          
  onCancelEdit      
}) {
  return (
    <section className="form-section">
      <h3>{editing ? "Edit Transaction" : "Add Transaction"}</h3>

      <form onSubmit={onSubmit} className="form">
        <div className="field">
          <label htmlFor="text">Description</label>
          <input
            id="text"
            type="text"
            placeholder="e.g. Salary, Rent"
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Type</label>
          <div className="type-toggle">
            <button
              type="button"
              className={type === "income" ? "active income" : ""}
              onClick={() => onTypeChange("income")}
            >
              Income
            </button>

            <button
              type="button"
              className={type === "expense" ? "active expense" : ""}
              onClick={() => onTypeChange("expense")}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "20px" }}>
          <button type="submit" className="btn-submit">
            {editing ? "Update" : "Add"}
          </button>

          {editing && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>

      </form>
    </section>
  )
}

export default AddTransaction