import { GROUPS } from "@/lib/plan";
import Grupo from "./Grupo";

export function generateStaticParams() {
  return GROUPS.map((g) => ({ id: g.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Grupo id={id} />;
}
