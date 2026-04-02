const Child = ({ product }) => {
  const {
    title,
    description,
    price,
    rating,
    brand,
    category,
    thumbnail,
    stock,
    tags,
    dimensions,
    reviews,
    images
  } = product;

  return (
    <div style={{display:"flex"}}>
    <div style={{ margin: "10px", padding: "10px", }}>
      <div style={{
  width: "320px",
  borderRadius: "15px",
  padding: "15px",
  margin: "15px",
  background: "#f0f0f0",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  fontFamily: "Arial, sans-serif",
  transition: "0.2s"
}}>

  {/* Thumbnail */}
  <img 
    src={thumbnail} 
    style={{
      width: "100%",
      height: "180px",
      objectFit: "cover",
      borderRadius: "10px"
    }} 
  />

  <h2>{title}</h2>
  <p style={{ color: "gray", fontSize: "14px" }}>{description}</p>

  {/* Details */}
  <div style={{ marginTop: "10px" }}>
    <p><strong>Brand:</strong> {brand}</p>
    <p><strong>Category:</strong> {category}</p>
    <p style={{ fontSize: "20px", color: "#e63946", fontWeight: "bold" }}>
      ₹{price}
    </p>
    <p style={{ color: "#f4a261" }}>⭐ {rating}</p>
    <p><strong>Stock:</strong> {stock}</p>
  </div>

  {/* Tags */}
  <div style={{ marginTop: "10px" }}>
    {tags.map((tag, i) => (
      <span 
        key={i}
        style={{
          background: "#e0f7fa",
          padding: "4px 8px",
          margin: "3px",
          borderRadius: "8px",
          fontSize: "12px",
          display: "inline-block"
        }}
      >
        {tag}
      </span>
    ))}
  </div>

  {/* Dimensions */}
  <div style={{ marginTop: "10px", fontSize: "13px", color: "#555" }}>
    <p>📦 W: {dimensions.width}</p>
    <p>📦 H: {dimensions.height}</p>
    <p>📦 D: {dimensions.depth}</p>
  </div>

  {/* Images */}
  <div style={{
    display: "flex",
    gap: "5px",
    marginTop: "10px",
    overflowX: "auto"
  }}>
    {images.map((img, i) => (
      <img 
        key={i} 
        src={img} 
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "8px",
          objectFit: "cover"
        }}
      />
    ))}
  </div>

  {/* Reviews */}
  <div style={{ marginTop: "10px" }}>
    {reviews.map((rev, i) => (
      <div 
        key={i} 
        style={{
          background: "#f9f9f9",
          padding: "8px",
          borderRadius: "8px",
          marginTop: "5px"
        }}
      >
        <p style={{ fontWeight: "bold" }}>{rev.reviewerName}</p>
        <p style={{ color: "#f4a261" }}>⭐ {rev.rating}</p>
        <p>{rev.comment}</p>
      </div>
    ))}
  </div>

</div>

    </div>
    </div>
  );
};

export default Child;