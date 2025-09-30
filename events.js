//---------- CALENDAR MODAL ----------
const modal1 = document.getElementById("match-modal");
const modalContent1 = document.getElementById("match-details");
const closeBtn1 = document.querySelector(".close");
document.querySelectorAll(".game").forEach(game => {
  game.addEventListener("click", () => {
    const matchId = game.dataset.match;
    // Example match details (later you can extend with real data)
    let content = "";
    if (matchId === "benfica-vs-porto") {
      content = `
        <h2>Benfica vs Porto</h2>
        <p><strong>Stadium:</strong> Estádio da Luz</p>
        <p><strong>Result:</strong> Benfica 2 - 1 Porto</p>
        <p><strong>Goals:</strong> Ramos (23'), Neres (78') | Taremi (64')</p>
      `;
    } else if (matchId === "benfica-vs-sporting") {
      content = `
        <h2>Benfica vs Sporting</h2>
        <p><strong>Stadium:</strong> Estádio da Luz</p>
        <p><strong>Status:</strong> Upcoming</p>
        <button class="buy-ticket">Buy Tickets</button>
      `;
    }
    modalContent1.innerHTML = content;
    modal1.style.display = "block";
  });
});
closeBtn1.addEventListener("click", () => {
  modal1.style.display = "none";
});
window.addEventListener("click", e => {
  if (e.target === modal1) modal1.style.display = "none";
});


//---------- EVENT MODAL ----------
const modal2 = document.getElementById("event-modal");
const modalContent2 = document.getElementById("event-details");
const closeBtn2 = document.querySelector(".close");
document.querySelectorAll(".details-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const eventCard = e.target.closest(".event-card");
    const eventId = eventCard.dataset.event;
    let details = "";
    if (eventId === "museum-tour") {
      details = `
        <h2>Benfica Museum Tour</h2>
        <p>Visit the Cosme Damião Museum and explore over 20,000 pieces of Benfica’s history. Includes access to the trophy room.</p>
        <p><strong>Price:</strong> €10 per person</p>
        <button class="book-btn">Book Now</button>
      `;
    } else if (eventId === "stadium-tour") {
      details = `
        <h2>Estádio da Luz Tour</h2>
        <p>Step onto the pitch, explore the locker rooms and media zone, and finish at the Benfica Megastore.</p>
        <p><strong>Price:</strong> €15 per person</p>
        <button class="book-btn">Book Now</button>
      `;
    } else if (eventId === "matchday-vip") {
      details = `
        <h2>Matchday VIP Experience</h2>
        <p>Enjoy Benfica matches from the best seats, with lounge access, food, drinks and a meet & greet with players.</p>
        <p><strong>Price:</strong> from €120</p>
        <button class="book-btn">Book Now</button>
      `;
    } else if (eventId === "kids-day") {
      details = `
        <h2>Junior Eagles Day</h2>
        <p>Special day for kids aged 6–12: football activities with Benfica youth coaches, mascot meet & greet, and a gift pack.</p>
        <p><strong>Price:</strong> €25 per child</p>
        <button class="book-btn">Book Now</button>
      `;
    }
    modalContent2.innerHTML = details;
    modal2.style.display = "block";
  });
});
closeBtn2.addEventListener("click", () => {
  modal2.style.display = "none";
});
window.addEventListener("click", e => {
  if (e.target === modal2) modal2.style.display = "none";
});