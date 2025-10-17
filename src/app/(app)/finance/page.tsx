
'use client';

import AiAdvisor from '@/components/finance/ai-advisor';
import ExpenseTracker from '@/components/finance/expense-tracker';
import FinanceCalculator from '@/components/finance/finance-calculator';
import Wallet from '@/components/finance/wallet';
import { FinanceProvider } from '@/components/finance/finance-provider';

function FinancePageContent() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Finance Tracker
        </h1>
        <p className="text-muted-foreground">
          Keep an eye on your spending and grow your savings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-3">
          <ExpenseTracker />
        </div>
        <div className="space-y-8 lg:col-span-2">
          <Wallet />
          <FinanceCalculator />
          <AiAdvisor />
        </div>
      </div>
    </div>
  );
}

export default function FinancePage() {
  return (
    <FinanceProvider>
      <FinancePageContent />
    </FinanceProvider>
  );
}
