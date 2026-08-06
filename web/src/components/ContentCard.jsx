import './ContentCard.css';

export default function ContentCard({ image, tag, title, description, href }) {
  const Wrapper = href ? 'a' : 'div';

  return (
    <Wrapper className="content-card" href={href}>
      <div className="content-card__media">
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <div className="content-card__placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="content-card__body">
        {tag && <span className="content-card__tag">{tag}</span>}
        <h3 className="content-card__title">{title}</h3>
        {description && <p className="content-card__description">{description}</p>}
      </div>
    </Wrapper>
  );
}
