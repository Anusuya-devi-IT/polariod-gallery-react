function Gallery({ dogname, image }) {
  return (
    
    <div className="dog-card" style={{ margin: "10px",border:"1px solid rgb(133, 126, 126)" }}>
      <img src={image} alt={dogname} className="img" style={{padding:"10px"}}/>
      <h4 style={{textAlign:"center",padding:"10px"}}>{dogname}</h4>
    </div>
   
  );
}
export default Gallery;

