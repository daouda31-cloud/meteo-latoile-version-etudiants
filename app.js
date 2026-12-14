let datetime = document.querySelector(".datetime")
// je demande a ma machine la date et l heur
let D = new Date()
let date = D.toLocaleDateString()
let heure = D.toLocaleTimeString()

datetime.innerHTML = ` <h2> ${date}</h2
<h3>${heure}</h3`

// on va aller interoger l api
let url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,weather_code"
fetch(url)
    .then(rep => { return rep.json() })
    .then(data => {
        console.log(data)
        // affiche le temps du jour
        afficheToday(data.current)
        // change le background du bdy
        weatherBg(data.current.weather_code)
         afficheLaMeteoDesJoursSuivantrs(data.daily)

    })

//role: affiche le temps qu'il fait aujaurd'huit
//paramettre: un objet, cuurent, les infos du temps qu'il fait actuellement
//retour/ rien
function afficheToday(current) {
    //je recupere la div qui a la classe current
    let div = document.querySelector(".current")
    // je construit mon petit bout de template
    let template = ` <div class="picto-weather picto-${weatherAnalysis(current.weather_code)}"></div>
                <p class="tmax">${current.temperature_2m}°c </p>`
    //j'insecte le template dans la div
    div.innerHTML = template
}

//role: transforme un code de temps en "mot"
//paramettre: le code numerique
// retour: le mot correspndant

function weatherAnalysis(code) {

    if (code == 0) {
        // clear sky
        return "sun"
    } else if (code >= 1 && code < 45) {
        // partialy cloudy
        return "suncloud"
    } else if (code >= 45 && code < 61) {
        // foggy & cloudy
        return "cloud"
    } else if ((code >= 61 && code < 71) || (code >= 80 && code < 85)) {
        // Rainy
        return "rain"
    } else if ((code >= 71 && code < 77) || (code >= 85 && code < 95)) {
        // snow
        return "snow"
    } else if (code > 95) {
        // thunder
        return "thunder"
    } else {
        return "coucou"
    }
}

// role: donner la bonne classe css au body en fonction du temps qu'il fait actuellement
//paramettre: code le code du temps,qu"il fait
//retour: rien
function weatherBg(code) {
    //je reconstruit le nom de la classe css
    let classeCSS = `bg-weather-${weatherAnalysis(code)}`
    //bg-weather-
    // je la donne au body
    document.querySelector("body").classList.add(classeCSS)
}

// role:j'achiche le temps des jours suivants
//paramettre: code,code temps des jours
//rerour: rien

function afficheLaMeteoDesJoursSuivantrs(daily){
//daily est un objet avec des cles temperature82m_max, temperature2m_min
//
let div = document.querySelector(".carousel-daily-container")
for (let i = 0; i <= 6; i++){
    let template = '<div class="dayly-weather">
                    <h4>${daily.time [i]}</h4>
                    <div class="minipicto minipicto-${weatherAnalysis(daily.weather_code[i])}"></di>
                    <h3 class="tmax">${daily.temperature_2m_max[i]}°C</h3>
                    <h3 class="tmin">${daily.temperature_2m_min[i]}°C</h3>  
                </div > '

                div.innerHTML += template
}

}