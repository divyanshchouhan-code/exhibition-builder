
import { ArrowUpRight } from "lucide-react";

function IndustryCard({ industry }) {
  return (
    <article className="industry-card">
      <div className="industry-image">
        <img
          src={industry.image}
          alt={industry.name}
          loading="lazy"
        />

        <span className="industry-number">
          {industry.number}
        </span>
      </div>

      <div className="industry-info">
        <div>
          <h3>{industry.name}</h3>
          <p>{industry.description}</p>
        </div>

        <span className="industry-arrow">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </article>
  );
}

export default IndustryCard;
