import './ParkCard.css'
function ParkCard({ name, location, image, description, onExplore }) {
  return (
    <article className="park-card">
      <img src={image} alt={name} className="park-image" />

      <div className="park-content">
        <p className="park-location">{location}</p>

        <h3>{name}</h3>

        <p className="park-description">
          {description}
        </p>

        <button className="park-button" 
        onClick={() => onExplore({ 
          name, 
          location, 
          image, 
          description})} >
          Explore Sanctuary
        </button>
      </div>
    </article>
  )
}

export default ParkCard