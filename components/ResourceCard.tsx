import Link from "next/link";
import Button from "./Button";

// types for the props - for safety - added "? so it can be optional
interface ResourceProps {
  slug?: string;
  name?: string;
  description?: string;
  category?: string;
  link?: string;
}

const ResourceCard = ({ name, slug, description, category, link }: ResourceProps) => {
  return (
    <div className="group border border-white/10 bg-black/60 backdrop-blur-sm rounded-xl p-6 hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-1">

      <h2 className="text-xl font-semibold text-white group-hover:text-orange-500 transition">{name}</h2>

      <span className="inline-block mt-2 text-xs bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full">
        {category}
      </span>

      <p className="text-gray-400 mt-4 text-sm leading-relaxed mb-6">
        {description}
      </p>

      <Button link={`/resources/${slug}`}>
        View Resource 
      </Button>
    </div>
  )
}

export default ResourceCard
