function UserCard({ id, name, role, email, phone, image }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 smooth-card" key={id}>
        <div className="image-wrapper">
          <img 
            src={image} 
            className="card-img-top" 
            alt={name}
          />
          <span className="badge badge-role">{role}</span>
        </div>
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title fw-bold text-dark">{name}</h5>
            <div className="text-muted small mt-2">
              <p className="mb-1">📧 {email}</p>
              <p className="mb-0">📱 {phone}</p>
            </div>
          </div>
        </div>
        <div className="card-footer bg-white border-0 pt-0 pb-3">
          <button className="btn w-100 view-button">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;