import './AnimalCard.css'

function AnimalCard({ name, category, location, image, description }) {
  return (
    <article className="animal-card">
      <img
        src={image}
        alt={name}
        className="animal-image"
      />

      <div className="animal-name">
        {name}
      </div>
        
      
    </article>
  )
}

export default AnimalCard