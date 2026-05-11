type Props = {
  text: string;
  example?: string;
};

export default function ExplanationBox({ text, example }: Props) {
  return (
    <div className="mb-8 max-w-xl">
      <p className="text-zinc-500 text-sm leading-relaxed mb-3">{text}</p>
      {example && (
        <pre className="bg-zinc-100 text-zinc-700 text-sm font-mono px-4 py-3 rounded-lg">
          {example}
        </pre>
      )}
    </div>
  );
}
