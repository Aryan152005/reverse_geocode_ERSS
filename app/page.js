'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { GoogleMap, LoadScript } from '@react-google-maps/api'
import SearchBox from './components/SearchBox'
import { useDebounce } from './hooks/useDebounce'
import Sidebar from './components/Sidebar'

const libraries = ['places']

const mapContainerStyle = {
  width: 'calc(100vw - 400px)', // Adjust width to account for sidebar
  height: '100vh',
  marginLeft: '400px' // Push map to the right
}

const center = {
  lat: 30.0668,
  lng: 79.0193
}

export default function Home() {
  const [map, setMap] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [transcriptText, setTranscriptText] = useState('')
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractionStatus, setExtractionStatus] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [currentMarker, setCurrentMarker] = useState(null)
  const [extractedData, setExtractedData] = useState(null)
  
  const autocompleteServiceRef = useRef(null)
  const placesServiceRef = useRef(null)
  const extractionTimeoutRef = useRef(null)

  const debouncedSearchValue = useDebounce(searchValue, 500)

  const onLoad = useCallback((map) => {
    setMap(map)
    if (window.google && window.google.maps && window.google.maps.places) {
      autocompleteServiceRef.current = new window.google.maps.places.AutocompleteService()
      placesServiceRef.current = new window.google.maps.places.PlacesService(map)
    }
  }, [])

  const onUnmount = useCallback(() => {
    setMap(null)
    autocompleteServiceRef.current = null
    placesServiceRef.current = null
  }, [])

  const navigateToPlace = (suggestion) => {
    if (placesServiceRef.current) {
      const request = {
        placeId: suggestion.place_id,
        fields: ['geometry', 'formatted_address', 'name']
      }
      
      placesServiceRef.current.getDetails(request, (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && place && place.geometry) {
          const location = {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          }
          
          if (map) {
            map.panTo(location)
            map.setZoom(15)
            
            if (currentMarker) {
              currentMarker.setMap(null)
            }
            
            const marker = new window.google.maps.Marker({
              position: location,
              map: map,
              title: place.name || place.formatted_address
            })
            
            setCurrentMarker(marker)
          }
        }
      })
    }
  }

  useEffect(() => {
    const searchPlaces = async () => {
      if (!debouncedSearchValue.trim() || debouncedSearchValue.length < 2) {
        setSuggestions([])
        setShowSuggestions(false)
        return
      }

      if (!autocompleteServiceRef.current) {
        console.warn('AutocompleteService not available')
        return
      }

      setIsSearching(true)

      try {
        const request = {
          input: debouncedSearchValue,
          types: ['establishment', 'geocode'],
          fields: ['place_id', 'formatted_address', 'name', 'geometry']
        }

        autocompleteServiceRef.current.getPlacePredictions(request, (predictions, status) => {
          setIsSearching(false)
          
          if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
            const limitedSuggestions = predictions.slice(0, 5)
            setSuggestions(limitedSuggestions)
            setShowSuggestions(true)
            
            if (limitedSuggestions.length > 0) {
              navigateToPlace(limitedSuggestions[0])
            }
          } else {
            setSuggestions([])
            setShowSuggestions(false)
          }
        })
      } catch (error) {
        console.error('Error searching places:', error)
        setIsSearching(false)
        setSuggestions([])
        setShowSuggestions(false)
      }
    }

    searchPlaces()
  }, [debouncedSearchValue])

  const handleSearchInputChange = (e) => {
    setSearchValue(e.target.value)
    if (e.target.value.trim() === '') {
      setSuggestions([])
      setShowSuggestions(false)
      if (currentMarker) {
        currentMarker.setMap(null)
        setCurrentMarker(null)
      }
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchValue(suggestion.description)
    setShowSuggestions(false)
    navigateToPlace(suggestion)
  }

  // Modified extractLocation to accept optional text parameter
  const extractLocation = async (directText = null) => {
    const textToProcess = directText || transcriptText
    
    if (!textToProcess.trim()) {
      setExtractionStatus('No text available for extraction.')
      return
    }

    // Clear any existing timeout
    if (extractionTimeoutRef.current) {
      clearTimeout(extractionTimeoutRef.current)
    }

    setIsExtracting(true)
    setExtractionStatus('Processing transcript with AI...')

    try {
      const response = await fetch('http://localhost:5002/extract-location', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: textToProcess
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      if (data.location && data.success) {
        setSearchValue(data.location)
        setExtractionStatus(`Location extracted`)
        setExtractedData(data.rawData)
        
        console.log('Extracted fields:', data.extractedFields)
        console.log('Raw LLM data:', data.rawData)
        
        const geocoder = new window.google.maps.Geocoder()
        geocoder.geocode({ address: data.location }, (results, status) => {
          if (status === 'OK' && results[0]) {
            const location = {
              lat: results[0].geometry.location.lat(),
              lng: results[0].geometry.location.lng()
            }
            
            if (map) {
              map.panTo(location)
              map.setZoom(15)
              
              if (currentMarker) {
                currentMarker.setMap(null)
              }
              
              const marker = new window.google.maps.Marker({
                position: location,
                map: map,
                title: data.location
              })
              
              setCurrentMarker(marker)
            }
          } else {
            setExtractionStatus('Location found but could not geocode: ' + data.location)
          }
        })
      } else {
        setExtractionStatus(data.message || 'No location found in the transcript.')
      }
    } catch (error) {
      console.error('Error extracting location:', error)
      setExtractionStatus('Error connecting to AI service. Please check if your server is running on localhost:5002.')
    } finally {
      setIsExtracting(false)
    }
  }

  const handleTranscriptChange = (e) => {
    setTranscriptText(e.target.value)
    if (extractionStatus) {
      setExtractionStatus('')
    }
  }

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
      libraries={libraries}
    >
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        {/* Sidebar with all components */}
        <Sidebar
          transcriptText={transcriptText}
          isExtracting={isExtracting}
          extractionStatus={extractionStatus}
          onTranscriptChange={handleTranscriptChange}
          onExtractLocation={extractLocation}
          extractedData={extractedData}
          onCloseExtractedData={() => setExtractedData(null)}
        />

        {/* Map container positioned to the right */}
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={10}
          center={center}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={{
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
        />

        {/* Search box positioned over the map */}
        <SearchBox
          searchValue={searchValue}
          suggestions={suggestions}
          showSuggestions={showSuggestions}
          isSearching={isSearching}
          onInputChange={handleSearchInputChange}
          onSuggestionClick={handleSuggestionClick}
          onFocus={() => {
            if (suggestions.length > 0) {
              setShowSuggestions(true)
            }
          }}
          onBlur={() => {
            setTimeout(() => setShowSuggestions(false), 200)
          }}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 1000
          }}
        />

        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </LoadScript>
  )
}
