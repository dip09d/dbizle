import React, { useRef, useState, useEffect, useCallback } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

const MapField = ({ libraries = ["places"], formData, setFormData, error }) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    libraries,
  });
  const[showMap, setShowMap] = useState(false);
  const inputRef = useRef(null);
  const mapRef = useRef(null);

  const [mapCenter, setMapCenter] = useState({
    lat: formData?.lat || 25.276987, // Default Dubai center
    lng: formData?.lng || 55.296249,
  });

  /** Handle Google Autocomplete selection */
  const handlePlaceChanged = useCallback(
    (autocomplete) => {
      const place = autocomplete.getPlace();
      if (!place?.geometry) {
        setFormData((prev) => ({ ...prev, locality: "" }));
        return;
      }

      const { formatted_address, geometry } = place;
      const lat = geometry.location.lat();
      const lng = geometry.location.lng();

      setFormData((prev) => ({
        ...prev,
        locality: formatted_address,
        lat,
        lng,
      }));
      setMapCenter({ lat, lng });
      setShowMap(prev => true);
    },
    [setFormData]
  );

  /** Initialize autocomplete once Google Maps script loads */
  useEffect(() => {
    if (!isLoaded || loadError || !inputRef.current) return;

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      componentRestrictions: { country: "ae" },
      fields: ["address_components", "geometry", "formatted_address"],
    });

    autocomplete.addListener("place_changed", () =>
      handlePlaceChanged(autocomplete)
    );

    return () => window.google.maps.event.clearInstanceListeners(autocomplete);
  }, [isLoaded, loadError, handlePlaceChanged]);

  /** Handle manual input typing */
  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    [setFormData]
  );

  /** Handle map click to update marker position */
  const handleMapClick = useCallback(
    (e) => {
      const lat = e.latLng.lat();
      const lng = e.latLng.lng();

      setFormData((prev) => ({
        ...prev,
        lat,
        lng,
        locality: prev.locality || "Selected on map",
      }));
      setMapCenter({ lat, lng });
    },
    [setFormData]
  );

  const mapContainerStyle = {
    height: "250px",
    width: "100%",
    borderRadius: "8px",
  };

  if (loadError) return <p>Map failed to load.</p>;

  return (
    <div>
      {/* Floating Input Field for Location */}
      <div className="form-floating mb-4">
        <input
          ref={inputRef}
          type="text"
          className="form-control pac-target-input"
          placeholder="Landmark"
          name="locality"
          id="locality"
          value={formData.locality || ""}
          onChange={handleChange}
          autoComplete="off"
        />
        <label>
          Location: <span className="required">*</span>
        </label>

        {error && <div className="invalid-feedback d-block">{error}</div>}
      </div>
      {
        showMap && (
          <div className="mb-3">
            {isLoaded ? (
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={mapCenter}
                zoom={12}
                onLoad={(map) => (mapRef.current = map)}
                onClick={handleMapClick}
              >
                <Marker position={mapCenter} />
              </GoogleMap>
            ) : (
              <p>Loading Map...</p>
            )}
          </div>
        )
      }

      <div>
        <span className="realtime visible-md" rel="INPUT#locality"></span>
        <p className="tip">
          <span className="realtip">Please enter your locality.</span>
        </p>
      </div>
    </div>
  );
};

export default MapField;
