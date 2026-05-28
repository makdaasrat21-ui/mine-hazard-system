// =====================
// USER MANUAL
// =====================
document.getElementById("manualBtn").onclick = function () {
    document.getElementById("manualPanel").style.display = "block";
};

function closeManual() {
    document.getElementById("manualPanel").style.display = "none";
}


// =====================
// MAP INIT (FIXED)
// =====================
var map = L.map('map').setView([9.03, 38.74], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);


// =====================
// CLICK ANYWHERE GIS
// =====================
map.on('click', function (e) {

    let lat = e.latlng.lat;
    let lng = e.latlng.lng;

    let risk = calculateRisk(lat, lng);

    L.marker([lat, lng]).addTo(map)
        .bindPopup(
            `<b>GIS Hazard Result</b><br>
             Lat: ${lat.toFixed(4)}<br>
             Lng: ${lng.toFixed(4)}<br>
             <b>Risk:</b> ${risk}`
        )
        .openPopup();
});


// =====================
// REAL GIS-BASED RISK MODEL (SIMPLIFIED SCIENTIFIC FACTORS)
// =====================
function calculateRisk(lat, lng) {

    let score = 0;

    // Ethiopian highland zone (real-world landslide susceptibility region concept)
    if (lat >= 5 && lat <= 14) score += 2;

    // slope proxy (GIS factor)
    let slope = Math.abs(Math.sin(lat * Math.PI / 180) * Math.cos(lng * Math.PI / 180)) * 10;
    if (slope > 6) score += 3;
    else if (slope > 3) score += 2;
    else score += 1;

    // rainfall/erosion zone proxy
    if (lat > 5 && lat < 11) score += 2;

    // geological variability proxy
    if (lng > 34 && lng < 40) score += 2;

    // classification
    if (score >= 8) return "VERY HIGH";
    if (score >= 6) return "HIGH";
    if (score >= 4) return "MEDIUM";
    return "LOW";
}