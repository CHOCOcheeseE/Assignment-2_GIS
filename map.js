var map = L.map('map').setView([-6.92126, 106.946573], 16.86);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

L.marker([-6.9188, 106.9470])
    .addTo(map)
    .bindPopup('Rumah Irfan!')
    .openPopup();

L.marker([-6.9191, 106.9470])
    .addTo(map)
    .bindPopup('Rumah Agus!')
    .openPopup();

fetch('Home.geojson')
  .then(response => response.json())
  .then(data => {
    L.geoJSON(data, {
      onEachFeature: function (feature, layer) {
        if (feature.properties && feature.properties.lokasi) {
          layer.bindPopup(feature.properties.lokasi);
        }
      }
    }).addTo(map);
  })
  .catch(error => {
    console.error('Gagal memuat GeoJSON:', error);
  });

fetch('Library_School.geojson')
  .then(response => response.json())
  .then(data => {
    L.geoJSON(data, {
      onEachFeature: function (feature, layer) {
        if (feature.properties && feature.properties.Blok) {
          layer.bindPopup(feature.properties.Blok);
        } else if (feature.properties && feature.properties.Jalan) {
          layer.bindPopup(feature.properties.Jalan);
        }
      }
    }).addTo(map);
  })
  .catch(error => {
    console.error('Gagal memuat GeoJSON:', error);
  });