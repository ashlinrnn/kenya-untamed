
import { useState } from 'react'

import parks from '../data/Parks'
import parkCoordinates from '../data/ParkCoordinates'

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Tooltip,
  useMap
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'
import './KenyaMap.css'


// Moves the map when a park is selected
function MapController({ selectedPark }) {
  const map = useMap()

  if (selectedPark) {
    const coordinates = parkCoordinates[selectedPark.name]

    if (coordinates) {
      map.flyTo(coordinates, 9, {
        duration: 1.5
      })
    }
  }

  return null
}


// Main map component
function KenyaMap({ onExplore }) {

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPark, setSelectedPark] = useState(null)

  const kenyaBounds = [
    [-5.0, 33.5],
    [5.5, 42.5]
  ]

  // Find parks matching the search
  const filteredParks = parks.filter((park) =>
    park.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Select a park from search results
  const handleSelectPark = (park) => {
    setSelectedPark(park)
    setSearchTerm(park.name)
  }

  return (

    <div className="kenya-map-container">

      {/* Search bar */}
      <div className="map-search">

        <input
          type="text"
          placeholder="Search for a national park or reserve..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
            setSelectedPark(null)
          }}
        />

        {searchTerm && (
          <button
            className="clear-search"
            onClick={() => {
              setSearchTerm('')
              setSelectedPark(null)
            }}
          >
            Clear
          </button>
        )}

        {/* Search results */}
        {searchTerm && !selectedPark && (

          <div className="search-results">

            {filteredParks.length > 0 ? (

              filteredParks.map((park) => (

                <button
                  key={park.name}
                  onClick={() => handleSelectPark(park)}
                >
                  {park.name}
                </button>

              ))

            ) : (

              <p>No parks found.</p>

            )}

          </div>

        )}

      </div>


      {/* Map */}
      <div className="kenya-map">

        <MapContainer
          center={[-0.5, 37.5]}
          zoom={6}
          minZoom={6}
          maxZoom={12}
          maxBounds={kenyaBounds}
          maxBoundsViscosity={1.0}
          scrollWheelZoom={true}
        >

          <MapController selectedPark={selectedPark} />

          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />


          {/* Park markers */}
          {parks.map((park) => {

            const coordinates = parkCoordinates[park.name]

            if (
              !Array.isArray(coordinates) ||
              coordinates.length !== 2 ||
              !coordinates.every(Number.isFinite)
            ) {
              return null
            }

            return (

              <CircleMarker
                key={park.name}
                center={coordinates}
                radius={selectedPark?.name === park.name ? 11 : 8}
                pathOptions={{
                  color: '#ffffff',
                  fillColor: '#315b3b',
                  fillOpacity: 1,
                  weight: 2
                }}
                eventHandlers={{
                  mouseover: (e) => {
                    e.target.setRadius(11)
                  },
                  mouseout: (e) => {
                    e.target.setRadius(
                      selectedPark?.name === park.name ? 11 : 8
                    )
                  }
                }}
              >

                <Tooltip direction="top" offset={[0, -8]}>
                  {park.name}
                </Tooltip>

                <Popup>

                  <div className="park-popup">

                    <h3>{park.name}</h3>

                    <p>{park.location}</p>

                    <button
                      onClick={() => onExplore?.(park)}
                    >
                      Explore Park
                    </button>

                  </div>

                </Popup>

              </CircleMarker>

            )
          })}

        </MapContainer>

      </div>

    </div>
  )
}

export default KenyaMap
