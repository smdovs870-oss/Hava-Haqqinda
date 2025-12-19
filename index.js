const havaForm = document.querySelector(".weatherForm");
const seherInput = document.querySelector(".cityInput");
const kart = document.querySelector(".card");
const apiAcar = "90b14e34d05d3cb788297e7b48a88367";

havaForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const seher = seherInput.value;

    if (seher === "") {
        xetaGoster("Zəhmət olmasa şəhər adını daxil edin");
        return;
    }

    const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=" + seher + "&appid=" + apiAcar + "&units=metric&lang=az";

    fetch(apiUrl)
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Hava məlumatı əldə edilə bilmədi");
            }
            return response.json();
        })
        .then(function(data) {
            havaGoster(data);
        })
        .catch(function(error) {
            console.error(error);
            xetaGoster("Hava məlumatı əldə edilə bilmədi");
        });
});

function havaGoster(data) {
    const ad = data.name;
    const temperatur = Math.round(data.main.temp);
    const tesvir = data.weather[0].description; // API-dən Azərbaycan dilində gələcək
    const emoji = havaEmojisi(data.weather[0].id);

    kart.style.display = "flex";
    kart.innerHTML = "<h2>" + ad + "</h2>" +
                     "<p>Temperatur: " + temperatur + "°C</p>" +
                     "<p>Hava: " + tesvir + "</p>" +
                     "<p>" + emoji + "</p>";
}

function havaEmojisi(id) {
    if (id >= 200 && id < 300) return "⛈️ İldırım və yağış";
    if (id >= 300 && id < 500) return "🌧️ Çiskin";
    if (id >= 500 && id < 600) return "🌦️ Yağış";
    if (id >= 600 && id < 700) return "❄️ Qar";
    if (id >= 700 && id < 800) return "🌫️ Duman";
    if (id === 800) return "☀️ Günəşli";
    if (id > 800) return "☁️ Buludlu";
    return "🌍 Hava məlum deyil";
}

function xetaGoster(mesaj) {
    kart.style.display = "flex";
    kart.innerHTML = "<p class='errorDisplay'>" + mesaj + "</p>";
}
