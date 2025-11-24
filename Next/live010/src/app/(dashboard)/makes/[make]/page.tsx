import type { Metadata } from 'next';

interface IMakeProps { 
  params: {
    make: string
  };
}

export function generateMetadata({ params }: IMakeProps): Metadata {
  return { 
    title: `Veiculos da marca ${params.make}`
  }
};

export default function Make({ params }: IMakeProps){
  return (
    <h1>{params.make}</h1>
  )
}