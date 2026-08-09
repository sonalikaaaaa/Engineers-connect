/*import React, { useEffect, useState } from 'react';
import { getEngineers } from '../api/api';

const EngineerList = () => {
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEngineers() {
      try {
        const res = await getEngineers();
        setEngineers(res.data);
      } catch (err) {
        alert('Failed to fetch engineers');
      }
      setLoading(false);
    }
    fetchEngineers();
  }, []);

  if (loading) return <p>Loading engineers...</p>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Engineers List</h2>
      {engineers.length === 0 ? (
        <p>No engineers found.</p>
      ) : (
        <ul>
          {engineers.map(e => (
            <li key={e.EngineerID}>
              <strong>{e.Name}</strong> — Skill: {e.Skill}, Location: {e.Location}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EngineerList;
*/

/*
import React, { useState, useRef } from 'react';  // <-- import useRef
import { getEngineersByLocation } from '../api/api';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './EngineerList.css';

const EngineerList = () => {
  const [location, setLocation] = useState('');
  const [radius, setRadius] = useState(5);
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // India default
  const [suggestions, setSuggestions] = useState([]);

  // Create a ref object to hold marker references
  const markerRefs = useRef({});

  const handleInputChange = async (e) => {
    const query = e.target.value;
    setLocation(query);

    if (query.length < 3) return;

    try {
      const res = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(query)}&key=fb3a3f6de3e747ed9d222bffd1da6a5e&limit=5`
      );
      const data = await res.json();
      const newSuggestions = data.results.map(r => r.formatted);
      setSuggestions(newSuggestions);
      if (newSuggestions.includes(query)) {
      await autoSearch(query);
    }
    } catch (error) {
      console.error('Autocomplete error:', error);
    }
  };

  /*const handleSearch = async () => {
    if (!location.trim()) {
      alert('Please enter a location');
      return;
    }

    setLoading(true);
    try {
      const geoRes = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(location)}&key=fb3a3f6de3e747ed9d222bffd1da6a5e`
      );
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        alert('Location not found');
        setLoading(false);
        return;
      }
      const { lat, lng } = geoData.results[0].geometry;
      setMapCenter([lat, lng]);

      const res = await getEngineersByLocation(lat, lng, radius);
      setEngineers(res.data);
    } catch (err) {
      console.error('Search failed:', err);
      alert('Failed to fetch engineers');
    }
    setLoading(false);
  };

  const autoSearch = async (locationQuery) => {
  setLoading(true);
  try {
    const geoRes = await fetch(
      `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(locationQuery)}&key=fb3a3f6de3e747ed9d222bffd1da6a5e`
    );
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      alert('Location not found');
      setLoading(false);
      return;
    }

    const { lat, lng } = geoData.results[0].geometry;
    setMapCenter([lat, lng]);

    const res = await getEngineersByLocation(lat, lng, 15); // Always use 15 miles
    setEngineers(res.data);
  } catch (err) {
    console.error('Auto search failed:', err);
    alert('Failed to fetch engineers');
  }
  setLoading(false);
};


  const blueIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  // Function to open popup on marker click
  const openPopupForEngineer = (id) => {
    const marker = markerRefs.current[id];
    if (marker) {
      marker.openPopup();
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Find Engineers Nearby</h2>

      <div style={{ marginBottom: '1rem' }}>
        <input
          className='location-search'
          placeholder="Enter location"
          value={location}
          onChange={handleInputChange}
          list="location-suggestions"
          style={{ marginRight: '1rem' }}
        />
        <datalist id="location-suggestions">
          {suggestions.map((s, idx) => (
            <option key={idx} value={s} />
          ))}
        </datalist>

        <div className="radius-options">
          <label className="radius-option">
            <input
              type="radio"
              name="radius"
              value={5}
              checked={radius === 5}
              onChange={() => setRadius(5)}
            />
            5 miles
          </label>
          <label className="radius-option">
            <input
              type="radio"
              name="radius"
              value={10}
              checked={radius === 10}
              onChange={() => setRadius(10)}
            />
            10 miles
          </label>
          <label className="radius-option">
            <input
              type="radio"
              name="radius"
              value={15}
              checked={radius === 15}
              onChange={() => setRadius(15)}
            />
            15 miles
          </label>
        </div>

        {/*<button onClick={handleSearch} style={{ marginLeft: '1rem' }}>
          Search
        </button>}
      </div>

      {loading ? (
        <p>Loading engineers...</p>
      ) : (
        <div className="engineer-list-container">
          {/* Engineers list on the left }
          <div className="engineer-list">
            {engineers.length === 0 ? (
              <p>No engineers found in this area.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {engineers.map(e => (
                  <li key={e.EngineerID} className="engineer-item">
                    <div
                      style={{ fontWeight: 'bold', cursor: 'pointer' }}
                      onClick={() => openPopupForEngineer(e.EngineerID)}
                    >
                      {e.Name}
                    </div>
                    <div>Skill: {e.Skill}</div>
                    <div>Location: {e.Location}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Map on the right }
          <div className="engineer-map">
            <MapContainer center={mapCenter} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {engineers.map(e => {
                if (
                  typeof e.Latitude !== 'number' ||
                  typeof e.Longitude !== 'number' ||
                  isNaN(e.Latitude) ||
                  isNaN(e.Longitude)
                ) {
                  console.warn('Skipping invalid engineer coordinates:', e);
                  return null;
                }
                return (
                  <Marker
                    key={e.EngineerID}
                    position={[e.Latitude, e.Longitude]}
                    icon={blueIcon}
                    ref={el => {
                      if (el) {
                        markerRefs.current[e.EngineerID] = el;
                      }
                    }}
                  >
                    <Popup>
                      <strong>{e.Name}</strong><br />
                      Skill: {e.Skill}<br />
                      Location: {e.Location}
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default EngineerList;
*/

import React, { useState, useRef, useEffect } from 'react'; // added useEffect
import { getEngineersByLocation } from '../api/api';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './EngineerList.css';

const EngineerList = () => {
  const [location, setLocation] = useState('');
  const [radius, setRadius] = useState(5);
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // India default
  const [suggestions, setSuggestions] = useState([]);

  const markerRefs = useRef({});

  // Debounce helper
  useEffect(() => {
    if (location.length < 3) {
      setSuggestions([]);
      setEngineers([]);
      return;
    }

    const handler = setTimeout(() => {
      fetchSuggestions(location);
    }, 300); // 300ms debounce

    return () => clearTimeout(handler);
  }, [location]);

  const fetchSuggestions = async (query) => {
    try {
      const res = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(query)}&key=fb3a3f6de3e747ed9d222bffd1da6a5e&limit=5`
      );
      const data = await res.json();
      const newSuggestions = data.results.map(r => r.formatted);
      setSuggestions(newSuggestions);

      // If query exactly matches a suggestion, trigger search
      if (newSuggestions.includes(query)) {
        autoSearch(query);
      }
    } catch (error) {
      console.error('Autocomplete error:', error);
    }
  };

  const autoSearch = async (locationQuery) => {
    setLoading(true);
    try {
      const geoRes = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(locationQuery)}&key=fb3a3f6de3e747ed9d222bffd1da6a5e`
      );
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        alert('Location not found');
        setLoading(false);
        return;
      }

      const { lat, lng } = geoData.results[0].geometry;
      setMapCenter([lat, lng]);

      // Use selected radius here
      const res = await getEngineersByLocation(lat, lng, radius);
      setEngineers(res.data);
    } catch (err) {
      console.error('Auto search failed:', err);
      alert('Failed to fetch engineers');
    }
    setLoading(false);
  };

  const blueIcon = new L.Icon({
    iconUrl:
      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  // Open popup for engineer marker
  const openPopupForEngineer = (id) => {
    const marker = markerRefs.current[id];
    if (marker) {
      marker.openPopup();
    }
  };

  // When radius changes, refetch engineers for current location (if any)
  useEffect(() => {
    if (!location || location.length < 3) return;
    if (suggestions.includes(location)) {
      autoSearch(location);
    }
  }, [radius]);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Find Engineers Nearby</h2>

      <div style={{ marginBottom: '1rem' }}>
        <input
          className="location-search"
          placeholder="Enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          list="location-suggestions"
          style={{ marginRight: '1rem' }}
        />
        <datalist id="location-suggestions">
          {suggestions.map((s, idx) => (
            <option key={idx} value={s} />
          ))}
        </datalist>

        <div className="radius-options">
          {[5, 10, 15].map((mile) => (
            <label key={mile} className="radius-option">
              <input
                type="radio"
                name="radius"
                value={mile}
                checked={radius === mile}
                onChange={() => setRadius(mile)}
              />
              {mile} miles
            </label>
          ))}
        </div>
      </div>

      {loading ? (
        <p>Loading engineers...</p>
      ) : (
        <div className="engineer-list-container">
          {/* Engineer list */}
          <div className="engineer-list">
            {engineers.length === 0 ? (
              <p>No engineers found in this area.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {engineers.map((e) => (
                  <li key={e.EngineerID} className="engineer-item">
                    <div
                      style={{ fontWeight: 'bold', cursor: 'pointer' }}
                      onClick={() => openPopupForEngineer(e.EngineerID)}
                    >
                      {e.Name}
                    </div>
                    <div>Skill: {e.Skill}</div>
                    <div>Location: {e.Location}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Map */}
          <div className="engineer-map">
            <MapContainer
              center={mapCenter}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {engineers.map((e) => {
                if (
                  typeof e.Latitude !== 'number' ||
                  typeof e.Longitude !== 'number' ||
                  isNaN(e.Latitude) ||
                  isNaN(e.Longitude)
                ) {
                  console.warn('Skipping invalid engineer coordinates:', e);
                  return null;
                }
                return (
                  <Marker
                    key={e.EngineerID}
                    position={[e.Latitude, e.Longitude]}
                    icon={blueIcon}
                    ref={(el) => {
                      if (el) {
                        markerRefs.current[e.EngineerID] = el;
                      }
                    }}
                  >
                    <Popup>
                      <strong>{e.Name}</strong>
                      <br />
                      Skill: {e.Skill}
                      <br />
                      Location: {e.Location}
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default EngineerList;

