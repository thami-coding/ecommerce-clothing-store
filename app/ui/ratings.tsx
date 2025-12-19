import { Star } from "lucide-react";

export default function Ratings() {
  return (
    <div className="mb-3 mt-2">
      <p className="flex items-center text-sm">
        <Star size={14} className="inline" fill="gold" stroke="orange" />
        <Star size={14} className="inline" fill="gold" stroke="orange" />
        <Star size={14} className="inline" stroke="orange" />
        <Star size={14} className="inline" stroke="orange" />
        <Star size={14} className="inline" stroke="orange" />
        
        <span className="pl-1">(100)</span>
      </p>
    </div>
  );
}
