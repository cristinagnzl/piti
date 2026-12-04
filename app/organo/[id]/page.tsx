import { AREAS } from "@/lib/calc";
import Organo from "./Organo";

export function generateStaticParams() {
  return AREAS.map((a) => ({ id: a.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Organo id={id} />;
}
