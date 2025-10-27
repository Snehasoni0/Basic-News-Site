import defaultImage from '../assets/defaultNews.jpg'

const NewsItem = ({ title, description, src, url }) => {
  const defaultDescription = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa modi tempore quis, corporis ullam explicabo. adipisicing elit. Culpa';
  return (
    <div
      className="card bg-dark text-light mb-3"
      style={{
        width: "320px",     // 👈 fixed card width
        flexShrink: 0,      // 👈 prevents shrinking in flex container
        border: "1px solid #333",
        borderRadius: "10px",
      }}
    >
      <img
        src={src ? src : defaultImage}
        className="card-img-top"
        alt={title}
        style={{
          height: "180px",
          objectFit: "cover",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
        }}
      />
      <div className="card-body">
        <h5 className="card-title">{title?.slice(0, 60)}</h5>
        <p className="card-text">{description ? description.slice(0, 100) : defaultDescription}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
