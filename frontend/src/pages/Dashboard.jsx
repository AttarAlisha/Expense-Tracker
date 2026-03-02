//pages> Dashboard.jsx

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Balance from '../components/Balance'
import IncomeExpense from '../components/IncomeExpense'
import AddTransaction from '../components/AddTransaction'
import TransactionList from '../components/TransactionList'

const API = 'http://localhost:5000/api/transactions'

function Dashboard() {
  const navigate = useNavigate()

  const [transactions, setTransactions] = useState([])
  const [text, setText] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  const numberFormatter = useMemo(
    () =>
      new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    []
  )

  const formatINR = (value) => `₹${numberFormatter.format(Math.abs(value))}`
  const formatSignedINR = (value) =>
    `${value < 0 ? '-' : ''}${formatINR(value)}`

  const authConfig = useCallback(() => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  }), [])

  const handleUnauthorized = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }, [navigate])

  const fetchTransactions = useCallback(async () => {
    try {
      setError('')
      const { data } = await axios.get(API, authConfig())
      setTransactions(data)
    } catch (err) {
      const status = err.response?.status
      if (status === 401) return handleUnauthorized()
      setError(err.response?.data?.message || 'Failed to load transactions')
    } finally {
      setLoading(false)
    }
  }, [authConfig, handleUnauthorized])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  // ✅ ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedText = text.trim()
    const numAmount = parseFloat(amount)

    if (!trimmedText || isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter valid text and positive amount.')
      return
    }
    if (editingId) {
      console.log("Updating ID:", editingId)
    }

    const value = type === 'income' ? numAmount : -numAmount

    try {
      setError('')

      if (editingId) {
        // UPDATE
        await axios.put(
          `${API}/${editingId}`,
          { text: trimmedText, amount: value },
          authConfig()
        )
        setToast('🖍 Transaction Updated Successfully')
      } else {
        // ADD
        await axios.post(
          API,
          { text: trimmedText, amount: value },
          authConfig()
        )
        setToast('✅ Transaction Added Successfully')
      }

      // Reset form
      setText('')
      setAmount('')
      setType('expense')
      setEditingId(null)

      fetchTransactions()
      setTimeout(() => setToast(''), 2000)

    } catch (err) {
      const status = err.response?.status
      if (status === 401) return handleUnauthorized()
      setError(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleDelete = async (id) => {
    try {
      setError('')
      await axios.delete(`${API}/${id}`, authConfig())
      fetchTransactions()
      setToast('🗑 Transaction Deleted Successfully')
      setTimeout(() => setToast(''), 2000)
    } catch (err) {
      const status = err.response?.status
      if (status === 401) return handleUnauthorized()
      setError(err.response?.data?.message || 'Failed to delete')
    }
  }

  // EDIT CLICK
  const handleEdit = (transaction) => {
    setText(transaction.text)
    setAmount(Math.abs(transaction.amount))
    setType(transaction.amount > 0 ? 'income' : 'expense')
    setEditingId(transaction._id)

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Cancel Edit
  const cancelEdit = () => {
    setText('')
    setAmount('')
    setType('expense')
    setEditingId(null)
  }

  const totalIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = Math.abs(
    transactions.filter((t) => t.amount < 0).reduce((sum, t) => sum + t.amount, 0)
  )

  const balance = totalIncome - totalExpense

  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header header-row">
        <div className="header-left">
          <div className="avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h1>Expense Tracker</h1>
            {user?.name && <p className="subtle">Welcome, {user.name}</p>}
          </div>
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* STATS */}
      <section className="stats-row">
        <Balance
          balance={balance}
          formatSignedINR={formatSignedINR}
          formatINR={formatINR}
        />
        <IncomeExpense
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          formatINR={formatINR}
        />
      </section>

      {/* ADD + LIST */}
      <section className="content-grid">
        <div>
          <AddTransaction
            text={text}
            amount={amount}
            type={type}
            onTextChange={setText}
            onAmountChange={setAmount}
            onTypeChange={setType}
            onSubmit={handleSubmit}
            editing={editingId}
            onCancelEdit={cancelEdit}
          />
          {error && <p className="error">{error}</p>}
        </div>

        <TransactionList
          transactions={transactions}
          loading={loading}
          formatINR={formatINR}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </section>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default Dashboard