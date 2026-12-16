
import { useRef, useState } from 'react'
import './App.css'
import ParkCard from './components/ParkCard'
import parks from './data/Parks'
import heroImage from './images/hero.jpg'
import animals from './data/animals'
import AnimalCard from './components/AnimalCard'
import backgroundImage from './images/background.jpg'
import KenyaMap from './components/KenyaMap' 


function App() {
  const parkGrid = useRef(null)
  const [search, setSearch] = useState('')
  const [selectedPark, setSelectedPark] = useState(null)

  const handleExplore = (park) => {
    setSelectedPark(park)
  }

  if (selectedPark) {
    const renderInformation = (value) => {
      if (value === null || value === undefined || value === '') {
        return null
      }

      if (Array.isArray(value)) {
        if (value.length === 0) return null

        return (
          <ul>
            {value.map((item, index) => (
              <li key={index}>
                {renderInformation(item)}
              </li>
            ))}
          </ul>
        )
      }

      if (typeof value === 'object') {
        const entries = Object.entries(value).filter(
          ([, item]) =>
            item !== null &&
            item !== undefined &&
            item !== ''
        )

        if (entries.length === 0) return null

        return (
          <ul>
            {entries.map(([key, item]) => (
              <li key={key}>
                <strong>
                  {key
                    .replace(/([A-Z])/g, ' $1')
                    .replace(/^./, (letter) =>
                      letter.toUpperCase()
                    )}
                  :
                </strong>{' '}
                {renderInformation(item)}
              </li>
            ))}
          </ul>
        )
      }

      return <span>{String(value)}</span>
    }

    const sections = [
      {
        title: 'Wildlife',
        data: selectedPark.wildlife
      },
      {
        title: 'Activities',
        data: selectedPark.activities
      },
      {
        title: 'Camping',
        data: selectedPark.camping
      },
      {
        title: 'Accommodation',
        data: selectedPark.accommodation
      },
      {
        title: 'Visitor Tips',
        data: selectedPark.visitorTips
      },
      {
        title: 'Safety Guidelines',
        data:
          selectedPark.safetyGuidelines ||
          selectedPark.guidelines
      },
      {
        title: 'What to Pack',
        data: selectedPark.whatToPack
      },
      {
        title: 'Best Time to Visit',
        data: selectedPark.bestTimeToVisit
      },
      {
        title: 'Entry Fees and Opening Hours',
        data: selectedPark.entryInfo
      },
      {
        title: 'Getting There',
        data: selectedPark.gettingThere
      },
      {
        title: 'Facilities',
        data: selectedPark.facilities
      }
    ].filter((section) => {
      const value = section.data

      if (
        value === null ||
        value === undefined ||
        value === ''
      ) {
        return false
      }

      if (Array.isArray(value) && value.length === 0) {
        return false
      }

      if (
        typeof value === 'object' &&
        !Array.isArray(value) &&
        Object.keys(value).length === 0
      ) {
        return false
      }

      return true
    })

    return (
      <div className="park-details">
        <button
          className="back-button"
          onClick={() => setSelectedPark(null)}
        >
          ← Back to Parks
        </button>

        <h1 className="park-details-title">
          {selectedPark.name}
        </h1>

        <p className="park-details-location">
          {selectedPark.location}
        </p>

        <div className="park-details-content">
          <div className="park-details-info">
            <p className="park-details-description">
              {selectedPark.description}
            </p>
          </div>

          <div className="park-details-photo">
            <img
              className="park-details-image"
              src={selectedPark.image}
              alt={selectedPark.name}
            />
          </div>
        </div>

        <div className="park-extra-information">
          {sections.map((section) => (
            <section
              className="park-info-section"
              key={section.title}
            >
              <h2>{section.title}</h2>
              {renderInformation(section.data)}
            </section>
          ))}
        </div>

        {selectedPark.officialSource && (
          <p className="park-official-source">
            <a
              href={selectedPark.officialSource}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit the official website for more information
            </a>
          </p>
        )}
      </div>
    )
  }

  const filteredParks = parks.filter((park) =>
    park.name.toLowerCase().includes(search.toLowerCase()) ||
    park.location.toLowerCase().includes(search.toLowerCase()) ||
    park.description.toLowerCase().includes(search.toLowerCase())
  )

  const filteredAnimals = animals.filter((animal) =>
    animal.name.toLowerCase().includes(search.toLowerCase())
  )

  const scrollRight = () => {
    const card = parkGrid.current?.querySelector('.park-card')

    if (card && parkGrid.current) {
      parkGrid.current.scrollBy({
        left: card.offsetWidth + 25,
        behavior: 'smooth'
      })
    }
  }

  const scrollLeft = () => {
    const card = parkGrid.current?.querySelector('.park-card')

    if (card && parkGrid.current) {
      parkGrid.current.scrollBy({
        left: -(card.offsetWidth + 25),
        behavior: 'smooth'
      })
    }
  }

  return (
    <div
      className="site"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <nav className="navbar">
        <h2 className="logo">KENYA UNTAMED</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#parks">Parks &amp; Reserves</a>
          <a href="#wildlife">Wildlife</a>
          <a href="#about">About</a> 
          <a href="map">Explore map</a>
        </div>
      </nav>

      <main>
        <section
          className="hero"
          style={{ backgroundImage: `url(${heroImage})` }}
          id="home"
        >
          <div className="hero-content">
            <p className="hero-label">
              KENYA UNTAMED
            </p>

            <h1>
              Discover the wild side of Kenya.
            </h1>

            <p className="hero-description">
              Explore Kenya&apos;s national parks, wildlife,
              and unforgettable destinations.
            </p>

            <button
              className="hero-button"
              onClick={() => {
                document.getElementById('parks')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }}
            >
              Explore Kenya
            </button>
          </div>
        </section>

        <section className="parks" id="parks">
          <div className="main-search">
            <input
              type="text"
              placeholder="Search parks, wildlife, destinations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <p>Featured Destinations</p>

          <h2>
            Journey through Kenya&apos;s most legendary ecosystems, where raw
            untamed nature meets pristine luxury retreats.
          </h2>

          <div className="carousel">
            <button
              className="carousel-button"
              onClick={scrollLeft}
              aria-label="Scroll parks left"
            >
              ←
            </button>

            <div
              className="park-grid"
              ref={parkGrid}
            >
              {filteredParks.length > 0 ? (
                filteredParks.map((park) => (
                  <ParkCard
                    key={park.name}
                    name={park.name}
                    location={park.location}
                    image={park.image}
                    description={park.description}
                    onExplore={() => handleExplore(park)}
                  />
                ))
              ) : (
                <p>No Parks Found</p>
              )}
            </div>

            <button
              className="carousel-button"
              onClick={scrollRight}
              aria-label="Scroll parks right"
            >
              →
            </button>
          </div>
        </section> 
        <section className='map' id='map'>
        <p>EXPLORE KENYA</p> 

        <h2>Discover Kenya through the map</h2> 

         <p>
    Explore the locations of Kenya's national parks,
    reserves and protected areas.
  </p> 
  <KenyaMap onExplore={handleExplore}/> 
  </section> 

        <section className="wildlife" id="wildlife">
          <p className="wildlife-label">
            WILDLIFE
          </p>

          <h2>
            Meet Kenya&apos;s wild inhabitants
          </h2>

          <p className="wildlife-intro">
            Discover the incredible animals that call Kenya home.
          </p>

          <div className="animal-grid">
            {filteredAnimals.length > 0 ? (
              filteredAnimals.map((animal) => (
                <AnimalCard
                  key={animal.name}
                  name={animal.name}
                  image={animal.image}
                />
              ))
            ) : (
              <p>No Wildlife Found</p>
            )}
          </div>
        </section>

        <section className="about" id="about">
          <h2>
            About Kenya Untamed
          </h2>

          <p>
            Kenya Untamed is a family project created to explore
            Kenya&apos;s wild places, national parks, reserves, and wildlife.
          </p>
        </section>

        <footer className="footer">
          <div className="footer-about">
            <h2>
              KENYA UNTAMED
            </h2>

            <p>
              A family journey through Kenya&apos;s
              wild places and wildlife.
            </p>
          </div>

          <div className="footer-links">
            <h3>
              EXPLORE
            </h3>

            <a href="#parks">
              Parks &amp; Reserves
            </a>

            <a href="#wildlife">
              Wildlife
            </a>

            <a href="#about">
              About
            </a>
          </div>

          <div className="footer-bottom">
            <p>
              © 2026 Kenya Untamed
            </p>

            <p>
              Made for the love of Kenya.
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
