function Balance({ balance, formatSignedINR, formatINR }) {
  return (
    <section className="balance-card">
      <h2>Balance</h2>
      <p className={`balance-value ${balance >= 0 ? 'positive' : 'negative'}`}>
        {formatSignedINR(balance)}
      </p>
      {balance < 0 && (
        <p className="balance-helper">
          You are overspending by {formatINR(Math.abs(balance))}
        </p>
      )}
    </section>
  )
}

export default Balance
