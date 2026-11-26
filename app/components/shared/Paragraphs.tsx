// Same markup the Portable Text "normal" block produced.
export default function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text, i) => (
        <p key={i} className="mt-2 mb-6">
          {text}
        </p>
      ))}
    </>
  );
}
