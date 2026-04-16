import { getClientData } from "./api.js";
import { renderData, showLoader, hideLoader, setFavicon } from "./ui.js";
import { ConnectionData } from "./model.js";

async function loadData() {
    try {
        showLoader();

        const rawData = await getClientData();

        console.log("===== DATOS COMPLETOS =====");
        console.log(rawData);

        const connection = new ConnectionData(rawData);
        const data = connection.getAllData();

        renderData(data);

        hideLoader();

    } catch (error) {
        console.error("Error:", error);
        alert("Error al cargar datos");
    }
}

function init() {
    setFavicon();

    // botón actualizar
    document.getElementById("refreshBtn")
        .addEventListener("click", loadData);

    loadData();
}

init();