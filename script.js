const personer = [
  {
    fornavn: "Ola",
    etternavn: "Nordmann",
    stilling: "Lærer",
    info: "Underviser i matematikk og naturfag.",
    bilde: "https://randomuser.me/api/portraits/men/1.jpg",
    telefon: { privat: "12345678", jobb: "87654321" }
  },
  {
    fornavn: "Kari",
    etternavn: "Hansen",
    stilling: "Rektor",
    info: "Ansvarlig for skolens drift.",
    bilde: "https://randomuser.me/api/portraits/women/2.jpg",
    telefon: { privat: "23456789", jobb: "98765432" }
  },
  {
    fornavn: "Per",
    etternavn: "Olsen",
    stilling: "IT-ansvarlig",
    info: "Jobber med skolens IT-systemer.",
    bilde: "https://randomuser.me/api/portraits/men/3.jpg",
    telefon: { privat: "34567890", jobb: "09876543" }
  },
  {
    fornavn: "Ola",
    etternavn: "Hansen",
    stilling: "Lærer",
    info: "Underviser i norsk.",
    bilde: "https://randomuser.me/api/portraits/men/4.jpg",
    telefon: { privat: "45678901", jobb: "10987654" }
  },
  {
    fornavn: "Anne",
    etternavn: "Berg",
    stilling: "Helsesykepleier",
    info: "Tar vare på elevenes helse.",
    bilde: "https://randomuser.me/api/portraits/women/5.jpg",
    telefon: { privat: "56789012", jobb: "21098765" }
  }
];

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

function visResultater() {
  const søk = searchInput.value.toLowerCase();
  resultsDiv.innerHTML = "";

  const treff = personer.filter(person =>
    person.fornavn.toLowerCase().includes(søk) ||
    person.etternavn.toLowerCase().includes(søk) ||
    (person.fornavn + " " + person.etternavn).toLowerCase().includes(søk)
  );

  if (treff.length === 0) {
    const error = document.createElement("p");
    error.innerText = "Ingen personer funnet.";
    error.className = "error";
    resultsDiv.appendChild(error);
  } else {
    treff.forEach(person => {
      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = person.bilde;

      const navn = document.createElement("h2");
      navn.innerText = person.fornavn + " " + person.etternavn;

      const stilling = document.createElement("p");
      stilling.innerText = "Stilling: " + person.stilling;

      const info = document.createElement("p");
      info.innerText = person.info;

      const privat = document.createElement("p");
      privat.innerText = "Privat: " + person.telefon.privat;

      const jobb = document.createElement("p");
      jobb.innerText = "Jobb: " + person.telefon.jobb;

      card.appendChild(img);
      card.appendChild(navn);
      card.appendChild(stilling);
      card.appendChild(info);
      card.appendChild(privat);
      card.appendChild(jobb);

      resultsDiv.appendChild(card);
    });
  }

  searchInput.value = "";
}

searchBtn.addEventListener("click", visResultater);

searchInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    visResultater();
  }
});