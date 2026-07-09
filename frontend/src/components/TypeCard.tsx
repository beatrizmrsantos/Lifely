
import Link from "next/link";

interface TypeCardProps {
  emoji: string;
  title: string;
  description: string;
  href: string;
}


export default function TypeCard({ emoji, title, description, href }: TypeCardProps) {
  return (
    <Link href={href} className="
  aspect-square w-56 overflow-hidden
  flex flex-col items-center justify-center gap-2
  rounded-2xl border border-gray-200
  p-4 text-center
  transition hover:shadow-md hover:-translate-y-0.5
  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
"
>
      <span>{emoji}</span>
      <h3 className="">{title}</h3>
      <p className="text-xs">{description}</p>
    </Link>
  );
}