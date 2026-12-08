export default function SplitHeading({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return <h1 className={className}>{text}</h1>;
}
