import './CardGrid.css';
import ContentCard from './ContentCard';

export default function CardGrid({ items }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <ContentCard key={item.title} {...item} />
      ))}
    </div>
  );
}
