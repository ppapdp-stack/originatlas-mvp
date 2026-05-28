const companies = [
  {
    name: "MediCore Bio Systems",
    category: "Medical Device",
    location: "Gyeonggi-do, Korea",
    employees: "45 employees",
    founded: "Founded 2014",
    cert: "ISO 13485",
    capability: "OEM Available",
    description: "Medical device manufacturer focused on diagnostic accessories and hospital-use consumables."
  },
  {
    name: "K-Beauty Labs Co., Ltd.",
    category: "Cosmetics OEM",
    location: "Incheon, Korea",
    employees: "120 employees",
    founded: "Founded 2010",
    cert: "CGMP",
    capability: "ODM Available",
    description: "Skincare and cosmetics OEM/ODM company serving export-oriented brands and private label clients."
  },
  {
    name: "RoboMotion Tech",
    category: "Robotics",
    location: "Seoul, Korea",
    employees: "32 employees",
    founded: "Founded 2018",
    cert: "ISO 9001",
    capability: "Project Based",
    description: "Industrial automation and robotics partner for smart manufacturing and robotic component development."
  },
  {
    name: "HanBuild Materials",
    category: "Construction Materials",
    location: "Busan, Korea",
    employees: "68 employees",
    founded: "Founded 2009",
    cert: "KS Certified",
    capability: "Export Ready",
    description: "Building material supplier focused on eco-friendly construction components and project-based supply."
  },
  {
    name: "Precision PolyTech",
    category: "Plastic Injection",
    location: "Gyeonggi-do, Korea",
    employees: "95 employees",
    founded: "Founded 2006",
    cert: "ISO 9001",
    capability: "OEM Available",
    description: "Precision plastic injection manufacturer serving electronics, consumer goods, and industrial parts."
  },
  {
    name: "NextWave Components",
    category: "Industrial Components",
    location: "Daegu, Korea",
    employees: "51 employees",
    founded: "Founded 2012",
    cert: "ISO 14001",
    capability: "B2B Supplier",
    description: "Industrial parts and component supplier for machinery, automation, and export-oriented buyers."
  }
];

function renderResults(list) {
  const results = document.getElementById("results");
  results.innerHTML = "";

  list.forEach((company) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${company.name}</h3>
      <div class="meta">
        <span class="badge">${company.category}</span>
        <span class="badge">${company.location}</span>
      </div>
      <p>${company.description}</p>
      <div class="meta">
        <span class="badge">${company.employees}</span>
        <span class="badge">${company.founded}</span>
        <span class="badge">${company.cert}</span>
        <span class="badge">${company.capability}</span>
      </div>
      <div class="card-actions">
        <a class="primary-btn" href="company.html">View Profile</a>
        <a class="secondary-btn" href="inquiry.html">Send Inquiry</a>
      </div>
    `;

    results.appendChild(card);
  });
}

function searchCompanies() {
  const keyword = document.getElementById("searchInput").value.toLowerCase().trim();

  if (!keyword) {
    renderResults(companies);
    return;
  }

  const filtered = companies.filter((company) =>
    company.name.toLowerCase().includes(keyword) ||
    company.category.toLowerCase().includes(keyword) ||
    company.location.toLowerCase().includes(keyword) ||
    company.description.toLowerCase().includes(keyword)
  );

  renderResults(filtered.length ? filtered : companies);
}

function quickSearch(keyword) {
  document.getElementById("searchInput").value = keyword;
  searchCompanies();
}

window.onload = function () {
  renderResults(companies);
};