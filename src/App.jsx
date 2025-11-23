import { useState } from "react";

export default function LocationFinder() {
  const [coords, setCoords] = useState({ lat: "", lng: "" });

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCoords({
          lat: position.coords.latitude.toString(),
          lng: position.coords.longitude.toString(),
        });
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleRedirect = () => {
    if (!coords.lat || !coords.lng) return;
    const url = `https://www.google.com/maps?q=${coords.lat},${coords.lng}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-5 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Location Finder
        </h1>
        <p className="text-gray-600 text-center mb-4 text-sm">
          Automatically fetch your current location or enter coordinates
          manually below.
        </p>

        <button
          onClick={handleGetLocation}
          className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 mb-4"
        >
          Get My Coordinates
        </button>

        <div className="grid grid-cols-1 gap-3 mb-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Latitude
            </label>
            <input
              type="text"
              value={coords.lat}
              placeholder="Enter latitude"
              onChange={(e) => setCoords({ ...coords, lat: e.target.value })}
              className="w-full p-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Longitude
            </label>
            <input
              type="text"
              value={coords.lng}
              placeholder="Enter longitude"
              onChange={(e) => setCoords({ ...coords, lng: e.target.value })}
              className="w-full p-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <button
            onClick={handleRedirect}
            disabled={!coords.lat || !coords.lng}
            className="w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed mt-1"
          >
            Open in Google Maps
          </button>
        </div>
      </div>
    </div>
  );
}
