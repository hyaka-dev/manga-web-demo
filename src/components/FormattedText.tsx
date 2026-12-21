export function FormattedText({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((p, i) => (
        <p className="mb-4 break-words last:mb-0" key={i}>
          {p
            .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
            .map((part, j) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={j}>{part.slice(2, -2)}</strong>
              ) : part.startsWith("*") &&
                part.endsWith("*") &&
                part.length > 2 ? (
                <em key={j}>{part.slice(1, -1)}</em>
              ) : (
                part
              ),
            )}
        </p>
      ))}
    </>
  );
}
