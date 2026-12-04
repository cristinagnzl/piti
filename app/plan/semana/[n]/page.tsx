import { WEEKS } from "@/lib/plan";
import Semana from "./Semana";

export function generateStaticParams() {
  return WEEKS.map((w) => ({ n: String(w.n) }));
}

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return <Semana n={Number(n)} />;
}
