
import { Wallet } from "lucide-react";
import { mono } from "../../components/portalStyles";
import { money } from "../data";

export default function BalanceCard({ balance, credits, debits }) {
  return (
    <div className="dashboard-card relative overflow-hidden bg-gradient-to-br from-[#873B16] to-[#632B12] text-white rounded-xl p-4 sm:p-5 lg:p-6 shadow-lg min-w-0">

      <div className="absolute -right-10 -top-12 w-40 h-40 rounded-full bg-[#FDBA74]/10 blur-2xl"></div>

      <div className="relative z-10 min-w-0">

        <div className="flex justify-between items-start gap-3">

          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs uppercase tracking-wide text-orange-100/80">
              Available wallet balance
            </p>

            <p className="font-heading text-2xl sm:text-3xl font-semibold mt-2 break-all">
              {money(balance)}
            </p>
          </div>

          <span className="dashboard-icon p-2 rounded-lg bg-white/15 text-orange-100 shrink-0">
            <Wallet size={20} />
          </span>

        </div>

        <div className={`grid grid-cols-2 gap-3 sm:gap-5 border-t border-white/20 mt-4 sm:mt-5 pt-4 text-sm font-bold ${mono}`}>

          <p className="min-w-0 break-words">
            <span className="block font-body font-normal text-[10px] sm:text-xs text-orange-100/70 mb-1">
              Total Credits
            </span>
            +{money(credits)}
          </p>

          <p className="min-w-0 break-words">
            <span className="block font-body font-normal text-[10px] sm:text-xs text-orange-100/70 mb-1">
              Total Debits
            </span>
            -{money(debits)}
          </p>

        </div>

      </div>

    </div>
  );
}
