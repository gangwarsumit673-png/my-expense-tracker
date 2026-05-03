import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState('Others'); // Default category
  const [transactions, setTransactions] = useState([]);

  const categories = ["Food", "Shopping", "Rent", "Salary", "Entertainment", "Others"];

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('expenses')) || [];
    setTransactions(savedData);
  }, []);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();
    if (!description || !amount || !date) return;
    
    const newTransaction = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      date: date,
      category: category // Category save ho rahi hai
    };
    
    setTransactions([newTransaction, ...transactions]);
    setDescription('');
    setAmount('');
    setCategory('Others');
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalBalance = transactions.reduce((acc, item) => acc + item.amount, 0).toFixed(2);

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-10 flex flex-col items-center font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-slate-800 tracking-tight">
          Expense Tracker <span className="text-blue-600 text-sm block font-medium">Pro Version</span>
        </h2>
        
        <div className="mb-8 p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl text-center shadow-inner border border-slate-100">
          <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold">Total Balance</h3>
         <h1 className={totalBalance >= 0 ? "text-4xl font-black mt-1 text-green-600" : "text-4xl font-black mt-1 text-red-600"}>
          ₹{totalBalance}
        </h1>
        </div>

        <form onSubmit={addTransaction} className="space-y-4 mb-8">
          <input 
            type="text" 
            placeholder="Kahan kharch kiya? (e.g. Pizza)" 
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          
          <div className="flex gap-2">
            <input 
              type="number" 
              placeholder="Amount" 
              className="w-1/2 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <select 
              className="w-1/2 p-3 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <input 
            type="date" 
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-200">
            Add Transaction
          </button>
        </form>

        <div className="space-y-3">
          <h3 className="font-bold text-slate-700 border-b border-slate-100 pb-2">History</h3>
          <div className="max-h-80 overflow-y-auto pr-1">
            {transactions.length === 0 && (
              <p className="text-center text-slate-400 py-4 text-sm italic">Abhi tak koi entry nahi hai.</p>
            )}
            {transactions.map((t) => (
              <div key={t.id} className={'flex justify-between items-center bg-white p-4 mb-3 rounded-xl border-l-4 shadow-sm hover:shadow-md transition-all ${t.amount < 0 ? "border-rose-500" : "border-emerald-500"}'}>
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-700 leading-tight">{t.description}</span>
                  <div className="flex gap-2 items-center mt-1">
                    <span className="bg-slate-100 text-slate-500 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">{t.category}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{t.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={'font-bold ${t.amount < 0 ? "text-rose-500" : "text-emerald-500"}'}>
                    {t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount)}
                  </span>
                  <button 
                    onClick={() => deleteTransaction(t.id)} 
                    className="text-slate-300 hover:text-rose-600 transition-colors text-xl"
                  >×</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;