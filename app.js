const map = L.map('map').setView([6.4485, 2.3556], 12);
 
// Fonds de carte
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
 
const clair = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  maxZoom: 19,
  subdomains: 'abcd',
  attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
});
 
L.control.layers({ 'OpenStreetMap': osm, 'Fond clair': clair }).addTo(map);
 
// Légende
const legende = L.control({ position: 'bottomright' });
legende.onAdd = () => {
  const div = L.DomUtil.create('div', 'legende');
  div.innerHTML = '<b>Légende</b><br><span style="color:#2c7fb8">■</span> Mes données';
  return div;
};
legende.addTo(map);
 
// Fenêtre de bienvenue
const accueil = document.getElementById('accueil');
document.getElementById('btn-entrer').onclick = () => accueil.classList.add('cache');
document.getElementById('btn-info').onclick = () => accueil.classList.remove('cache');
 
// ... votre code fetch(...) ici, inchangé ...
fetch('data/points.geojson')
  .then(r => r.json())
  .then(data => {
    L.geoJSON(data, {
      onEachFeature: (f, layer) => layer.bindPopup(f.properties.nom)
    }).addTo(map);
  });



