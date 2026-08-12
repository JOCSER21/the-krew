import mascotCream from '../assets/brand/mascot-cream.png';
import './BrandMark.css';

export default function BrandMark({ as: Tag = 'div', ...rest }) {
  return (
    <Tag className="brand-lockup" {...rest}>
      <img src={mascotCream} className="brand-lockup__mascot" alt="" />
      <span className="brand-lockup__wordmark" role="img" aria-label="THE KREW" />
    </Tag>
  );
}
