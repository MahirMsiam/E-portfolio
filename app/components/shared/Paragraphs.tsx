// Same markup the Portable Text "normal" block produced.
export default function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text, i) => (
        <p key={`${i}-${text.slice(0, 16)}`} className="mt-2 mb-6">
          {text}
        </p>
      ))}
    </>
  );
}
