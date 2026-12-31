
"use client";

import { useState, useEffect } from "react";
import BalanceCard from "./components/BalanceCard";
import FundWallet from "./components/FundWallet";
import TransactionTable from "./components/TransactionTable";
import TransactionModal from "./components/TransactionModal";
import { sources } from "./data";
import DashboardLayout from "../components/DashboardLayout";

export default function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [credits, setCredits] = useState(0);
  const [debits, setDebits] = useState(0);
  const [transactions, setTransactions] = useState([]);

  const [showFunding, setShowFunding] = useState(false);
  const [selected, setSelected] = useState(null);

  async function fetchWallet() {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/wallet", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch wallet");
      }

      setBalance(Number(data.balance));
      setCredits(Number(data.totalCredits));
      setDebits(Number(data.totalDebits));

      setTransactions(
        data.transactions.map((transaction) => ({
          id: transaction.id,
          type: transaction.type === "deposit" ? "Credit" : "Debit",
          amount: Number(transaction.amount),
          date: new Date(transaction.createdAt).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
          status:
            transaction.status === "success"
              ? "Completed"
              : transaction.status,
          note: transaction.description,
          method: transaction.type === "deposit" ? "Deposit" : "Withdrawal",
          fee: 0,
        }))
      );
    } catch (error) {
      console.error("Wallet fetch error:", error);
    }
  }

  useEffect(() => {
    fetchWallet();

    window.addEventListener("walletUpdated", fetchWallet);

    return () => {
      window.removeEventListener("walletUpdated", fetchWallet);
    };
  }, []);

  async function addMoney(amount, source = sources[0]) {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/wallet/deposit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ amount: Number(amount) }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Deposit failed");
      }

      await fetchWallet();
      setShowFunding(false);
    } catch (error) {
      console.error("Deposit error:", error);
      alert(error.message);
    }
  }

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-5xl min-w-0 font-body text-[#873B16] animate-dashboard">

        {showFunding ? (
          <div className="animate-fade-up min-w-0">
            <FundWallet
              balance={balance}
              onAdd={addMoney}
              onBack={() => setShowFunding(false)}
            />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:gap-5">

              <BalanceCard
                balance={balance}
                credits={credits}
                debits={debits}
              />

            </div>

            <div className="mt-4 sm:mt-6 animate-fade-up animation-delay-200 min-w-0">
              <TransactionTable
                transactions={transactions}
                onSelect={setSelected}
              />
            </div>
          </>
        )}

        {selected && (
          <TransactionModal
            transaction={selected}
            onClose={() => setSelected(null)}
          />
        )}

      </div>
    </DashboardLayout>
  );
}
