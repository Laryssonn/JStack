import Link from "next/link";
import type { Metadata } from "next";

async function getMakes(){
  await new Promise(resolve => setTimeout(resolve, 3000));

  return ['Ford', 'Chevrolet', 'Toyota', 'Honda', 'BMW', 'Audi'];
}

export const metadata: Metadata = {
  title: "Todos os as marcas",
};

export default async function Makes(){
  const makes = await getMakes();

  return (
    <div>
      <h1 className="mb-10 font-xlg">Marcas</h1>
      <div className="grid grid-cols-6 gap-4 mt-10">
        {makes.map(make => (
          <Link href={`/makes/${make}`} key={make}>
            <div key={make} className="bg-zinc-900 rounded-lg border border-zinc-700 grid place-items-center h-56">
              {make}
            </div>
          </Link>
      ))}
      </div>
    </div>
  );
}