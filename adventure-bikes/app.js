// ===== CSV PARSER & DATA LOADER =====

async function loadCSV() {
  const response = await fetch('Adventure_Bikes_India_Bangalore_250cc_to_900cc_Comparison.csv');
  const text = await response.text();
  return parseCSV(text);
}

function parseCSV(text) {
  const lines = text.split('\n').filter(line => line.trim());
  const headers = parseCSVLine(lines[0]);
  const bikes = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length < headers.length) continue;

    const row = {};
    headers.forEach((header, idx) => {
      row[header.trim()] = values[idx] ? values[idx].trim() : '';
    });

    bikes.push({
      rank: parseInt(row['Best Buy Rank']) || i,
      valueScore: parseFloat(row['Value Score (10)']) || 0,
      performanceScore: parseFloat(row['Performance Score (10)']) || 0,
      featuresScore: parseFloat(row['Features Score (10)']) || 0,
      offRoadScore: parseFloat(row['Off-Road Score (10)']) || 0,
      touringScore: parseFloat(row['Touring Score (10)']) || 0,
      overallScore: parseFloat(row['Overall Score (50)']) || 0,
      verdict: row['Best Buy Verdict'] || '',
      priceCategory: row['Price Category'] || '',
      name: row['Bike Name'] || '',
      brand: row['Brand'] || '',
      cc: parseInt(row['Engine CC']) || 0,
      engineType: row['Engine Type'] || '',
      power: parseFloat(row['Max Power (bhp)']) || 0,
      torque: parseFloat(row['Max Torque (Nm)']) || 0,
      transmission: row['Transmission'] || '',
      cooling: row['Cooling'] || '',
      exPrice: parseInt(row['Ex-Showroom Price (₹)']) || 0,
      onRoadPrice: parseInt(row['On-Road Price Bangalore (₹ Approx)']) || 0,
      fuelTank: parseFloat(row['Fuel Tank (L)']) || 0,
      mileage: parseFloat(row['Mileage ARAI (kmpl)']) || 0,
      topSpeed: parseInt(row['Top Speed (kmph)']) || 0,
      weight: parseFloat(row['Kerb Weight (kg)']) || 0,
      seatHeight: parseInt(row['Seat Height (mm)']) || 0,
      groundClearance: parseInt(row['Ground Clearance (mm)']) || 0,
      frontSusp: row['Front Suspension'] || '',
      rearSusp: row['Rear Suspension'] || '',
      frontBrake: row['Front Brake'] || '',
      rearBrake: row['Rear Brake'] || '',
      abs: row['ABS Type'] || '',
      tyreType: row['Tyre Type'] || '',
      frontWheel: parseInt(row['Front Wheel (inch)']) || 0,
      rearWheel: parseInt(row['Rear Wheel (inch)']) || 0,
      rideModes: row['Riding Modes'] || 'No',
      tractionControl: row['Traction Control'] === 'Yes',
      tft: (row['TFT Display'] || '').toLowerCase().includes('yes') || (row['TFT Display'] || '').toLowerCase().includes('tft'),
      bluetooth: row['Bluetooth Connectivity'] === 'Yes',
      usb: row['USB Charging'] === 'Yes',
      cruiseControl: row['Cruise Control'] === 'Yes',
      quickShifter: row['Quick Shifter'] === 'Yes',
      ledHeadlamp: row['LED Headlamp'] === 'Yes',
      availability: row['Availability Status'] || '',
      rating: parseFloat(row['Customer Rating (out of 5)']) || 0,
      bestFor: row['Best For'] || '',
      pros: row['Pros'] || '',
      cons: row['Cons'] || ''
    });
  }
  return bikes;
}

// Handle CSV fields with commas inside quotes
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

// ===== BIKE MEDIA (YouTube links) =====
// Images are generated as SVG inline since all image hosting sites block hotlinking
const bikeYoutube = {
  "TVS Apache RTX 300 Base": "https://www.youtube.com/results?search_query=TVS+Apache+RTX+300+review+ride",
  "BMW F 450 GS Base": "https://www.youtube.com/results?search_query=BMW+F+450+GS+review+ride+2025",
  "KTM 390 Adventure X": "https://www.youtube.com/results?search_query=KTM+390+Adventure+X+2025+review",
  "Royal Enfield Himalayan 450 (Kaza)": "https://www.youtube.com/results?search_query=Royal+Enfield+Himalayan+450+review",
  "KTM 250 Adventure": "https://www.youtube.com/results?search_query=KTM+250+Adventure+2025+review",
  "Hero Xpulse 210 Top": "https://www.youtube.com/results?search_query=Hero+Xpulse+210+review+2025",
  "TVS Apache RTX 300 Built to Order": "https://www.youtube.com/results?search_query=TVS+Apache+RTX+300+Built+to+Order",
  "BMW F 450 GS Trophy": "https://www.youtube.com/results?search_query=BMW+F+450+GS+Trophy+review",
  "KTM 390 Adventure R": "https://www.youtube.com/results?search_query=KTM+390+Adventure+R+2025+review",
  "KTM 390 Enduro R": "https://www.youtube.com/results?search_query=KTM+390+Enduro+R+2025+review",
  "Triumph Scrambler 400 XC": "https://www.youtube.com/results?search_query=Triumph+Scrambler+400+XC+review",
  "TVS Apache RTX 300 Top": "https://www.youtube.com/results?search_query=TVS+Apache+RTX+300+Top+review",
  "Suzuki V-Strom 800DE": "https://www.youtube.com/results?search_query=Suzuki+V-Strom+800DE+review+India",
  "Triumph Tiger 900 Rally Pro": "https://www.youtube.com/results?search_query=Triumph+Tiger+900+Rally+Pro+review",
  "KTM 890 Adventure R": "https://www.youtube.com/results?search_query=KTM+890+Adventure+R+review",
  "Triumph Tiger 900 GT": "https://www.youtube.com/results?search_query=Triumph+Tiger+900+GT+review",
  "BMW F 850 GS": "https://www.youtube.com/results?search_query=BMW+F+850+GS+review+India",
  "KTM 390 Adventure": "https://www.youtube.com/results?search_query=KTM+390+Adventure+2025+review",
  "Bajaj Dominar 400": "https://www.youtube.com/results?search_query=Bajaj+Dominar+400+2025+review",
  "Yezdi Adventure (Single HL)": "https://www.youtube.com/results?search_query=Yezdi+Adventure+review+2025",
  "Hero Xpulse 210 Base": "https://www.youtube.com/results?search_query=Hero+Xpulse+210+Base+review",
  "BMW F 450 GS Exclusive": "https://www.youtube.com/results?search_query=BMW+F+450+GS+Exclusive+review",
  "Triumph Tiger Sport 660": "https://www.youtube.com/results?search_query=Triumph+Tiger+Sport+660+review",
  "Suzuki V-Strom SX 250": "https://www.youtube.com/results?search_query=Suzuki+V-Strom+SX+250+review",
  "Honda NX500": "https://www.youtube.com/results?search_query=Honda+NX500+review+India",
  "Triumph Scrambler 400 X": "https://www.youtube.com/results?search_query=Triumph+Scrambler+400+X+review",
  "Kawasaki Versys-X 300": "https://www.youtube.com/results?search_query=Kawasaki+Versys+X+300+review",
  "Yezdi Adventure (Dual HL)": "https://www.youtube.com/results?search_query=Yezdi+Adventure+Dual+HL+review",
  "Husqvarna Svartpilen 401": "https://www.youtube.com/results?search_query=Husqvarna+Svartpilen+401+review",
  "Royal Enfield Himalayan 450 (Kamet)": "https://www.youtube.com/results?search_query=Royal+Enfield+Himalayan+450+Kamet",
  "Royal Enfield Himalayan 450 (Summit)": "https://www.youtube.com/results?search_query=Royal+Enfield+Himalayan+450+Summit",
  "Kawasaki Versys 650": "https://www.youtube.com/results?search_query=Kawasaki+Versys+650+review+India",
  "Kawasaki KLX 230": "https://www.youtube.com/results?search_query=Kawasaki+KLX+230+review",
  "BMW G 310 GS": "https://www.youtube.com/results?search_query=BMW+G+310+GS+review+India",
  "Benelli TRK 502": "https://www.youtube.com/results?search_query=Benelli+TRK+502+review+India",
  "Benelli TRK 502X": "https://www.youtube.com/results?search_query=Benelli+TRK+502X+review",
  "BMW F 850 GS Adventure": "https://www.youtube.com/results?search_query=BMW+F+850+GS+Adventure+review",
  "Aprilia Tuareg 660": "https://www.youtube.com/results?search_query=Aprilia+Tuareg+660+review",
  "Kawasaki KLX 230R S": "https://www.youtube.com/results?search_query=Kawasaki+KLX+230R+S+review",
  "Kawasaki KLE 500 (Upcoming)": "https://www.youtube.com/results?search_query=Kawasaki+KLE+500+upcoming",
  "Royal Enfield Himalayan 650 (Upcoming)": "https://www.youtube.com/results?search_query=Royal+Enfield+Himalayan+650+upcoming"
};

// ===== APP STATE =====
let bikes = [];
const selectedBikes = new Set();

// ===== UTILITIES =====

function formatPrice(price) {
  if (!price) return 'TBA';
  if (price >= 100000) {
    return '₹' + (price / 100000).toFixed(2) + 'L';
  }
  return '₹' + price.toLocaleString('en-IN');
}

// Generate image path from bike name (local SVG files in images/ folder)
function getBikeImageUrl(bike) {
  const slug = bike.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return 'images/' + slug + '.svg';
}

// Get YouTube link for a bike
function getBikeYoutubeUrl(bike) {
  return bikeYoutube[bike.name] || `https://www.youtube.com/results?search_query=${encodeURIComponent(bike.name + ' review')}`;
}

// ===== RENDERING =====

function createBikeCard(bike) {
  const isTop3 = bike.rank <= 3;
  const isUpcoming = bike.availability.toLowerCase().includes('upcoming');
  const isSelected = selectedBikes.has(bike.rank);

  return `
    <div class="bike-card ${isSelected ? 'selected' : ''}" data-rank="${bike.rank}" onclick="showDetail(${bike.rank})">
      <span class="card-rank ${isTop3 ? 'top-3' : ''}">#${bike.rank}</span>
      <div class="card-compare-check ${isSelected ? 'checked' : ''}" onclick="event.stopPropagation(); toggleCompare(${bike.rank})"></div>
      <img class="card-image" src="${getBikeImageUrl(bike)}" alt="${bike.name}" loading="lazy">
      <div class="card-body">
        <div class="card-brand">${bike.brand}</div>
        <div class="card-title">${bike.name}</div>
        <div class="card-verdict">${bike.verdict}</div>
        <div class="card-specs">
          <div class="spec-item">
            <span class="spec-label">Engine</span>
            <span class="spec-value">${bike.cc}cc</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Power</span>
            <span class="spec-value">${bike.power} bhp</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Weight</span>
            <span class="spec-value">${bike.weight} kg</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">G.Clearance</span>
            <span class="spec-value">${bike.groundClearance} mm</span>
          </div>
        </div>
        <div class="card-price">
          <div class="price-ex">
            <span class="price-label">Ex-Showroom</span>
            <span class="price-value">${formatPrice(bike.exPrice)}</span>
          </div>
          <span class="price-onroad">On-road: ${formatPrice(bike.onRoadPrice)}</span>
        </div>
        <div class="card-scores">
          ${bike.overallScore > 0 ? `<span class="score-badge ${bike.overallScore >= 40 ? 'high' : ''}">${bike.overallScore}/50</span>` : '<span class="score-badge">TBA</span>'}
          ${bike.rating > 0 ? `<span class="score-badge">★ ${bike.rating}</span>` : ''}
        </div>
        <div class="card-tags">
          ${bike.tft ? '<span class="tag">TFT</span>' : ''}
          ${bike.quickShifter ? '<span class="tag">Quickshifter</span>' : ''}
          ${bike.cruiseControl ? '<span class="tag">Cruise</span>' : ''}
          ${bike.tractionControl ? '<span class="tag">TC</span>' : ''}
          ${bike.frontWheel === 21 ? '<span class="tag">21" Front</span>' : ''}
        </div>
        <span class="availability ${isUpcoming ? 'upcoming' : 'available'}">${bike.availability}</span>
        <a href="${getBikeYoutubeUrl(bike)}" target="_blank" rel="noopener" class="youtube-link" onclick="event.stopPropagation()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          Watch Review
        </a>
      </div>
    </div>
  `;
}

function renderBikes(bikeList) {
  const grid = document.getElementById('bikesGrid');
  if (bikeList.length === 0) {
    grid.innerHTML = '<div class="no-results"><h3>No bikes match your filters</h3><p>Try adjusting the filters above</p></div>';
    return;
  }
  grid.innerHTML = bikeList.map(createBikeCard).join('');
}

// ===== FILTERING & SORTING =====

function applyFilters() {
  let filtered = [...bikes];

  const category = document.getElementById('categoryFilter').value;
  const brand = document.getElementById('brandFilter').value;
  const budget = document.getElementById('budgetFilter').value;
  const sort = document.getElementById('sortFilter').value;

  if (category !== 'all') {
    filtered = filtered.filter(b => b.priceCategory === category);
  }
  if (brand !== 'all') {
    filtered = filtered.filter(b => b.brand === brand);
  }
  if (budget !== 'all') {
    const [min, max] = budget.split('-').map(Number);
    filtered = filtered.filter(b => b.onRoadPrice >= min && b.onRoadPrice <= max);
  }

  switch (sort) {
    case 'rank': filtered.sort((a, b) => a.rank - b.rank); break;
    case 'price-low': filtered.sort((a, b) => a.exPrice - b.exPrice); break;
    case 'price-high': filtered.sort((a, b) => b.exPrice - a.exPrice); break;
    case 'power': filtered.sort((a, b) => b.power - a.power); break;
    case 'weight': filtered.sort((a, b) => a.weight - b.weight); break;
    case 'score': filtered.sort((a, b) => b.overallScore - a.overallScore); break;
  }

  renderBikes(filtered);
}

function populateFilters() {
  const categories = [...new Set(bikes.map(b => b.priceCategory))];
  const brands = [...new Set(bikes.map(b => b.brand))].sort();

  const catSelect = document.getElementById('categoryFilter');
  categories.forEach(cat => {
    catSelect.innerHTML += `<option value="${cat}">${cat}</option>`;
  });

  const brandSelect = document.getElementById('brandFilter');
  brands.forEach(brand => {
    brandSelect.innerHTML += `<option value="${brand}">${brand}</option>`;
  });
}

// ===== COMPARE =====

function toggleCompare(rank) {
  if (selectedBikes.has(rank)) {
    selectedBikes.delete(rank);
  } else {
    if (selectedBikes.size >= 4) {
      alert('You can compare up to 4 bikes at a time');
      return;
    }
    selectedBikes.add(rank);
  }
  updateCompareButton();
  applyFilters();
}

function updateCompareButton() {
  const btn = document.getElementById('compareBtn');
  btn.textContent = `Compare (${selectedBikes.size})`;
  btn.disabled = selectedBikes.size < 2;
}

function showComparison() {
  if (selectedBikes.size < 2) return;

  const selected = bikes.filter(b => selectedBikes.has(b.rank));

  const specs = [
    // --- Image & Identity ---
    ['Image', b => `<img src="${getBikeImageUrl(b)}" alt="${b.name}" style="width:150px;height:100px;object-fit:cover;border-radius:8px;">`, true],
    ['Brand', b => b.brand],
    ['Category', b => b.priceCategory],
    ['Best For', b => b.bestFor],
    ['Verdict', b => `<span style="color:var(--green);font-size:0.75rem">${b.verdict}</span>`],

    // --- Scores ---
    ['_section', 'SCORES'],
    ['Overall Score', b => b.overallScore > 0 ? `<strong>${b.overallScore}/50</strong>` : 'TBA'],
    ['Value Score', b => b.valueScore || 'TBA'],
    ['Performance Score', b => b.performanceScore || 'TBA'],
    ['Features Score', b => b.featuresScore || 'TBA'],
    ['Off-Road Score', b => b.offRoadScore || 'TBA'],
    ['Touring Score', b => b.touringScore || 'TBA'],
    ['Customer Rating', b => b.rating > 0 ? `★ ${b.rating}/5` : 'N/A'],

    // --- Pricing ---
    ['_section', 'PRICING (BANGALORE)'],
    ['Ex-Showroom', b => `<strong>${formatPrice(b.exPrice)}</strong>`],
    ['On-Road Approx', b => `<strong>${formatPrice(b.onRoadPrice)}</strong>`],

    // --- Engine & Performance ---
    ['_section', 'ENGINE & PERFORMANCE'],
    ['Engine CC', b => `${b.cc}cc`],
    ['Engine Type', b => b.engineType],
    ['Max Power', b => `${b.power} bhp`],
    ['Max Torque', b => `${b.torque} Nm`],
    ['Transmission', b => b.transmission],
    ['Cooling', b => b.cooling],
    ['Top Speed', b => `${b.topSpeed} kmph`],
    ['Mileage (ARAI)', b => `${b.mileage} kmpl`],

    // --- Dimensions & Weight ---
    ['_section', 'DIMENSIONS & WEIGHT'],
    ['Kerb Weight', b => `${b.weight} kg`],
    ['Seat Height', b => `${b.seatHeight} mm`],
    ['Ground Clearance', b => `${b.groundClearance} mm`],
    ['Fuel Tank', b => `${b.fuelTank} L`],

    // --- Suspension & Brakes ---
    ['_section', 'SUSPENSION & BRAKES'],
    ['Front Suspension', b => b.frontSusp],
    ['Rear Suspension', b => b.rearSusp],
    ['Front Brake', b => b.frontBrake],
    ['Rear Brake', b => b.rearBrake],
    ['ABS Type', b => b.abs],

    // --- Wheels & Tyres ---
    ['_section', 'WHEELS & TYRES'],
    ['Tyre Type', b => b.tyreType],
    ['Front Wheel', b => `${b.frontWheel} inch`],
    ['Rear Wheel', b => `${b.rearWheel} inch`],

    // --- Electronics & Features ---
    ['_section', 'ELECTRONICS & FEATURES'],
    ['Riding Modes', b => b.rideModes],
    ['Traction Control', b => b.tractionControl ? '✓ Yes' : '✗ No'],
    ['TFT Display', b => b.tft ? '✓ Yes' : '✗ No'],
    ['Bluetooth', b => b.bluetooth ? '✓ Yes' : '✗ No'],
    ['USB Charging', b => b.usb ? '✓ Yes' : '✗ No'],
    ['Cruise Control', b => b.cruiseControl ? '✓ Yes' : '✗ No'],
    ['Quick Shifter', b => b.quickShifter ? '✓ Yes' : '✗ No'],
    ['LED Headlamp', b => b.ledHeadlamp ? '✓ Yes' : '✗ No'],

    // --- Availability ---
    ['_section', 'AVAILABILITY & LINKS'],
    ['Status', b => b.availability],
    ['YouTube Review', b => `<a href="${getBikeYoutubeUrl(b)}" target="_blank" rel="noopener" style="color:#ff4444;">▶ Watch Review</a>`],

    // --- Pros & Cons ---
    ['_section', 'PROS & CONS'],
    ['Pros', b => `<span style="color:var(--green);font-size:0.75rem">${b.pros.split(';').map(p => '✓ ' + p.trim()).join('<br>')}</span>`],
    ['Cons', b => `<span style="color:var(--red);font-size:0.75rem">${b.cons.split(';').map(c => '✗ ' + c.trim()).join('<br>')}</span>`],
  ];

  let html = '<table class="comparison-table"><thead><tr><th>Specification</th>';
  selected.forEach(b => {
    html += `<td class="bike-col-header">${b.name}</td>`;
  });
  html += '</tr></thead><tbody>';

  specs.forEach(item => {
    // Section header row
    if (item[0] === '_section') {
      html += `<tr class="compare-section-row"><td colspan="${selected.length + 1}">${item[1]}</td></tr>`;
      return;
    }

    const [label, getter] = item;
    html += `<tr><td>${label}</td>`;
    selected.forEach(b => {
      html += `<td>${getter(b)}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table>';

  document.getElementById('comparisonTable').innerHTML = html;
  document.getElementById('compareModal').classList.add('active');
}

// ===== DETAIL VIEW =====

function showDetail(rank) {
  const bike = bikes.find(b => b.rank === rank);
  if (!bike) return;

  const pros = bike.pros.split(';').map(p => p.trim()).filter(p => p);
  const cons = bike.cons.split(';').map(c => c.trim()).filter(c => c);

  const html = `
    <div class="detail-header">
      <img class="detail-image" src="${getBikeImageUrl(bike)}" alt="${bike.name}">
      <div class="detail-info">
        <span class="brand">${bike.brand}</span>
        <h2>${bike.name}</h2>
        <div class="detail-verdict">${bike.verdict}</div>
        <div class="detail-scores">
          <div class="detail-score-item"><span class="score-val">${bike.overallScore || 'TBA'}</span><span class="score-lbl">Overall /50</span></div>
          <div class="detail-score-item"><span class="score-val">${bike.valueScore || 'TBA'}</span><span class="score-lbl">Value /10</span></div>
          <div class="detail-score-item"><span class="score-val">${bike.performanceScore || 'TBA'}</span><span class="score-lbl">Performance /10</span></div>
          <div class="detail-score-item"><span class="score-val">${bike.offRoadScore || 'TBA'}</span><span class="score-lbl">Off-Road /10</span></div>
          <div class="detail-score-item"><span class="score-val">${bike.touringScore || 'TBA'}</span><span class="score-lbl">Touring /10</span></div>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h3>Specifications</h3>
      <div class="detail-specs-grid">
        <div class="detail-spec"><span class="label">Engine</span><span class="value">${bike.cc}cc</span></div>
        <div class="detail-spec"><span class="label">Type</span><span class="value">${bike.engineType}</span></div>
        <div class="detail-spec"><span class="label">Power</span><span class="value">${bike.power} bhp</span></div>
        <div class="detail-spec"><span class="label">Torque</span><span class="value">${bike.torque} Nm</span></div>
        <div class="detail-spec"><span class="label">Transmission</span><span class="value">${bike.transmission}</span></div>
        <div class="detail-spec"><span class="label">Cooling</span><span class="value">${bike.cooling}</span></div>
        <div class="detail-spec"><span class="label">Top Speed</span><span class="value">${bike.topSpeed} kmph</span></div>
        <div class="detail-spec"><span class="label">Mileage</span><span class="value">${bike.mileage} kmpl</span></div>
        <div class="detail-spec"><span class="label">Fuel Tank</span><span class="value">${bike.fuelTank} L</span></div>
        <div class="detail-spec"><span class="label">Weight</span><span class="value">${bike.weight} kg</span></div>
        <div class="detail-spec"><span class="label">Seat Height</span><span class="value">${bike.seatHeight} mm</span></div>
        <div class="detail-spec"><span class="label">Ground Clearance</span><span class="value">${bike.groundClearance} mm</span></div>
        <div class="detail-spec"><span class="label">Front Susp</span><span class="value">${bike.frontSusp}</span></div>
        <div class="detail-spec"><span class="label">Rear Susp</span><span class="value">${bike.rearSusp}</span></div>
        <div class="detail-spec"><span class="label">Front Brake</span><span class="value">${bike.frontBrake}</span></div>
        <div class="detail-spec"><span class="label">Rear Brake</span><span class="value">${bike.rearBrake}</span></div>
        <div class="detail-spec"><span class="label">ABS</span><span class="value">${bike.abs}</span></div>
        <div class="detail-spec"><span class="label">Tyre Type</span><span class="value">${bike.tyreType}</span></div>
        <div class="detail-spec"><span class="label">Wheels</span><span class="value">${bike.frontWheel}" / ${bike.rearWheel}"</span></div>
      </div>
    </div>

    <div class="detail-section">
      <h3>Pricing (Bangalore)</h3>
      <div class="detail-specs-grid">
        <div class="detail-spec"><span class="label">Ex-Showroom</span><span class="value">${formatPrice(bike.exPrice)}</span></div>
        <div class="detail-spec"><span class="label">On-Road Approx</span><span class="value">${formatPrice(bike.onRoadPrice)}</span></div>
      </div>
    </div>

    <div class="detail-section">
      <h3>Features</h3>
      <div class="detail-specs-grid">
        <div class="detail-spec"><span class="label">Ride Modes</span><span class="value">${bike.rideModes}</span></div>
        <div class="detail-spec"><span class="label">TFT Display</span><span class="value">${bike.tft ? '✓ Yes' : '✗ No'}</span></div>
        <div class="detail-spec"><span class="label">Bluetooth</span><span class="value">${bike.bluetooth ? '✓ Yes' : '✗ No'}</span></div>
        <div class="detail-spec"><span class="label">USB Charging</span><span class="value">${bike.usb ? '✓ Yes' : '✗ No'}</span></div>
        <div class="detail-spec"><span class="label">Cruise Control</span><span class="value">${bike.cruiseControl ? '✓ Yes' : '✗ No'}</span></div>
        <div class="detail-spec"><span class="label">Quick Shifter</span><span class="value">${bike.quickShifter ? '✓ Yes' : '✗ No'}</span></div>
        <div class="detail-spec"><span class="label">Traction Control</span><span class="value">${bike.tractionControl ? '✓ Yes' : '✗ No'}</span></div>
        <div class="detail-spec"><span class="label">LED Headlamp</span><span class="value">${bike.ledHeadlamp ? '✓ Yes' : '✗ No'}</span></div>
      </div>
    </div>

    <div class="detail-section">
      <h3>📺 Watch Video Review</h3>
      <a href="${getBikeYoutubeUrl(bike)}" target="_blank" rel="noopener" class="youtube-btn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        Watch ${bike.name} Review on YouTube
      </a>
    </div>

    <div class="detail-section">
      <h3>Pros & Cons</h3>
      <div class="pros-cons">
        <div class="pros">
          <h4>👍 Pros</h4>
          <ul>${pros.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="cons">
          <h4>👎 Cons</h4>
          <ul>${cons.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  `;

  document.getElementById('detailContent').innerHTML = html;
  document.getElementById('detailModal').classList.add('active');
}

// ===== EVENT LISTENERS =====

document.getElementById('categoryFilter').addEventListener('change', applyFilters);
document.getElementById('brandFilter').addEventListener('change', applyFilters);
document.getElementById('budgetFilter').addEventListener('change', applyFilters);
document.getElementById('sortFilter').addEventListener('change', applyFilters);
document.getElementById('compareBtn').addEventListener('click', showComparison);

document.getElementById('closeModal').addEventListener('click', () => {
  document.getElementById('compareModal').classList.remove('active');
});
document.getElementById('closeDetailModal').addEventListener('click', () => {
  document.getElementById('detailModal').classList.remove('active');
});

document.getElementById('compareModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
});
document.getElementById('detailModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('compareModal').classList.remove('active');
    document.getElementById('detailModal').classList.remove('active');
  }
});

// ===== INIT =====

async function init() {
  try {
    bikes = await loadCSV();
    document.getElementById('totalBikes').textContent = bikes.length;
    document.getElementById('totalBrands').textContent = [...new Set(bikes.map(b => b.brand))].length;
    populateFilters();
    renderBikes(bikes);
  } catch (err) {
    console.error('Failed to load CSV:', err);
    document.getElementById('bikesGrid').innerHTML = `
      <div class="no-results">
        <h3>Failed to load data</h3>
        <p>Make sure the CSV file is in the same directory. Error: ${err.message}</p>
      </div>`;
  }
}

init();
