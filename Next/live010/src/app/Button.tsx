'use client';

export function Button({children}: {children?: React.ReactNode }) {
  return (
    <div className="border-2 border-solid">
      <button style={{borderRadius: 10, padding: 10, background:'red'}} onClick={() => alert("Oskey!")}>Click me</button>
      {children}
    </div>
  )
}