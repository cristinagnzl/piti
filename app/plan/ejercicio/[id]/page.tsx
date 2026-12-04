import { EXERCISES } from "@/lib/plan";
import Ejercicio from "./Ejercicio";

export function generateStaticParams() {
  return EXERCISES.map((e) => ({ id: e.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Ejercicio id={id} />;
}
