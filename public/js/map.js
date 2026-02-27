console.log("MAP TOKEN:", mapToken);
mapboxgl.accessToken = mapToken;
const coordinates = listing?.geometry?.coordinates;

if (!coordinates || coordinates.length !== 2) {
  console.error("Invalid coordinates:", coordinates);
} else {
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 12,
  });

  const popup = new mapboxgl.Popup({ offset: 25, maxWidth: "300px" })
    .setHTML(`<h3>${listing.location}</h3><p>This is the listing location</p>`);

  new mapboxgl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(popup)
    .addTo(map);
}z