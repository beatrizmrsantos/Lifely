import Image from "next/image";
import TypeCard from "@/components/TypeCard";
import { mediaTypes } from "@/lib/info";


export default function Home() {

  return (
    <div className="flex flex-wrap gap-4 p-6">
      {mediaTypes.map((type) => (
        <div className="">
          <TypeCard key={type.id} emoji={type.emoji} title={type.title} description={type.description} href={type.href} />
        </div>
      ))}
    </div>
  );
}
