function IncomeExpense({ totalIncome, totalExpense, formatINR }) {
  return (
    <section className="summary">
      <div className="summary-item income">
        <span className="label">Income</span>
        <span className="value">+{formatINR(totalIncome)}</span>
      </div>
      <div className="summary-item expense">
        <span className="label">Expense</span>
        <span className="value">-{formatINR(totalExpense)}</span>
      </div>
    </section>
  )
}

export default IncomeExpense
