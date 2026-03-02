const spinner = document.getElementById('loading-spinner');
const inputbox = document.getElementById('country-input');
const searchbtn = document.getElementById('search-btn');
const countryinf = document.getElementById('country-info');
const bordering = document.getElementById('bordering-countries');
const err = document.getElementById('error-message');

spinner.classList.add("hidden");
async function searchCountry(countryName) {
    try {
        countryinf.innerHTML='';
        bordering.innerHTML='';
        err.innerHTML='';

        spinner.classList.remove("hidden");// Show loading spinner
        // Fetch country data
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        const data = await response.json();
        const country = data[0];
        // Update DOM
        document.getElementById('country-info').innerHTML = `
    <h2>${country.name.common}</h2>
    <p><strong>Capital:</strong> ${country.capital[0]}</p>
    <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
    <p><strong>Region:</strong> ${country.region}</p>
    <img src="${country.flags.svg}" alt="${country.name.common} flag" width=50%>`;
    // Fetch bordering countries
    if (!country.borders || country.borders.length === 0){
        bordering.innerHTML=`<p>No Bordering Countries</p>`;
        return;
    }
    for (const code of country.borders){
        const bordresponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        if (!bordresponse.ok){
            continue;
        }
        const borddata = await bordresponse.json();
        const bordcountry = borddata[0];
        bordering.innerHTML +=`<article class = "border-item"><p>${bordcountry.name.common}</p> 
            <img src="${bordcountry.flags.svg}" alt="${bordcountry.name.common} flag" width = 90px></article>`;

    }
        // Update bordering countries section
    } catch (error) {
        // Show error message
        err.innerText = error;
    } finally {
        spinner.classList.add("hidden");// Hide loading spinner
    }
}

// Event listeners
document.getElementById('search-btn').addEventListener('click', () => {
    const country = document.getElementById('country-input').value;
    searchCountry(country);
});
document.getElementById('country-input').addEventListener('keydown', function(event){
    if (event.key === 'Enter'){
        const country = document.getElementById('country-input').value;
        searchCountry(country);
    }
});