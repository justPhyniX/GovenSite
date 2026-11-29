const configPromise = fetch("/config.json").then(response => {
    if (!response.ok) {
        throw new Error("Failed to load config.json");
    }

    return response.json();
});

async function getWeather() {
    const config = await configPromise;
    let response = await fetch(`${config.apiBaseUrl}/api/GetWeather`);

    if(!response.ok) {
        throw new Error('Failed to fetch weather data');
    }

    return await response.json();
}

async function getDiscography(artist) {
    const config = await configPromise;
    let response = await fetch(`${config.apiBaseUrl}/api/GetDiscography?artist=${artist}`);

    if(!response.ok) {
        throw new Error('Failed to fetch discography data');
    }

    return await response.json();
}