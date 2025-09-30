let allSquads = {}; // will hold JSON data
document.addEventListener("DOMContentLoaded", () => {
  const seasonBtn = document.getElementById("seasonBtn");
  const seasonList = document.getElementById("seasonList");
  const tbody = document.querySelector("#squadTable tbody");

  // Generate all seasons from 2010/2011 to 2025/2026
  const allSeasons = [];
  for (let start = 2010; start <= 2025; start++) {
    const end = start + 1;
    allSeasons.push(`${start}/${end}`);
  }

  // 1. Load data from squad-data.json
  fetch("Squads/squad-data.json")
    .then(res => res.json())
    .then(data => {
      allSquads = data;

      // Populate season list (all seasons regardless of JSON)
      allSeasons.forEach(season => {
        const li = document.createElement("li");
        li.textContent = season;
        li.addEventListener("click", () => {
          loadSquad(season);
          seasonList.classList.add("hidden");
          seasonBtn.textContent = `${season} ▼`;
        });
        seasonList.appendChild(li);
      });

      // Auto-load the latest season (2025/2026)
      const latest = allSeasons[allSeasons.length - 1];
      loadSquad(latest);
      seasonBtn.textContent = `${latest} ▼`;
    });

  // Toggle dropdown
  seasonBtn.addEventListener("click", () => {
    seasonList.classList.toggle("hidden");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!seasonBtn.contains(e.target) && !seasonList.contains(e.target)) {
      seasonList.classList.add("hidden");
    }
  });

  // 2. Function to load squad table
  function loadSquad(season) {
    tbody.innerHTML = "";
    const players = allSquads[season];
    if (!players) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="9" style="text-align:center; opacity:0.6;">
        No data available for ${season}
      </td>`;
      tbody.appendChild(tr);
      return;
    }

    players.forEach(p => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p.position || ""}</td>
        <td><img src="${p.img || ""}" alt="${p.name || ""}"></td>
        <td>${p.name || ""}</td>
        <td>${p.age || ""}</td>
        <td>${p.value || ""}</td>
        <td>${p.salary || ""}</td>
        <td>${p.contract || ""}</td>
        <td>${p.goals || ""}</td>
        <td>${p.assists || ""}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // 3. Sorting
  const table = document.getElementById("squadTable");
  const headers = table.querySelectorAll("th");
  headers.forEach((header, index) => {
    header.addEventListener("click", () => {
      const rows = Array.from(table.querySelectorAll("tbody tr"));
      const type = header.dataset.sort;
      const sorted = rows.sort((a, b) => {
        let valA = a.children[index].innerText;
        let valB = b.children[index].innerText;
        if (["age", "value", "salary", "goals", "assists", "contract"].includes(type)) {
          return Number(valA) - Number(valB);
        }
        return valA.localeCompare(valB);
      });

      if (header.classList.contains("asc")) {
        sorted.reverse();
        header.classList.remove("asc");
        header.classList.add("desc");
      } else {
        header.classList.remove("desc");
        header.classList.add("asc");
      }

      tbody.innerHTML = "";
      sorted.forEach(row => tbody.appendChild(row));
    });
  });
});


// Presidents
const presidents = [
  { name: "José Ferreira", img: "../assets/images/presidents/josé-ferreira.jpg", period: "1904-1910" },
  { name: "António de Oliveira", img: "../assets/images/presidents/antónio-de-oliveira.jpg", period: "1910-1915" },
  { name: "Joaquim da Silva", img: "../assets/images/presidents/joaquim-da-silva.jpg", period: "1915-1920" },
  // … more presidents
];
const tbody = document.querySelector("#presidents tbody");
presidents.forEach(p => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${p.name}</td><td>${p.img}</td><td>${p.period}</td>`;
  tbody.appendChild(tr);
});