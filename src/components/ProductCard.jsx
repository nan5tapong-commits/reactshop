function ProductCard({ id, name, price, category, description, image }) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 border-0 smooth-card" key={id}>
        <div className="image-wrapper">
          <img 
            src={image} 
            className="card-img-top" 
            alt={name}
          />
          <span className="badge badge-category">{category}</span>
        </div>
        <div className="card-body d-flex flex-column">
          <h6 className="card-title fw-bold text-truncate">{name}</h6>
          <p className="card-text small text-muted flex-grow-1 mb-3">
            {description}
          </p>
          <div className="d-flex justify-content-between align-items-center mt-auto">
            <h5 className="text-primary fw-bold mb-0">฿{price.toLocaleString()}</h5>
            <button className="btn btn-sm add-button">
              🛒 Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;