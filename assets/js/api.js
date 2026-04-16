const API_KEY = "7d1dcc5cf177489b924b4b974a1f0645";

export async function getClientData() {
    const ipRes = await fetch("https://api.ipify.org/?format=json");
    const ipData = await ipRes.json();

    const geoRes = await fetch(`https://api.ipgeolocation.io/v3/ipgeo?apiKey=${API_KEY}&ip=${ipData.ip}`);
    const geoData = await geoRes.json();

    return geoData;
}