import type { Metadata } from "next";
import { TaxLedger } from "@/components/tax-quiz/tax-ledger";

export const metadata: Metadata = {
  title: "答题台账 · 税务师刷题台",
  description: "税务师刷题台作答记录",
};

export default function TaxQuizLedgerPage() {
  return <TaxLedger />;
}
