export function renderData(dataArray) {
    const container = document.getElementById("data-container");
    container.innerHTML = "";

    dataArray.forEach(item => {
        container.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card p-3 text-center shadow">
                    <h5>${item.label}</h5>
                    
                    ${
                        item.isImage
                        ? `<img src="${item.value}" style="max-width:70px;">`
                        : `<p class="fs-5">${item.value}</p>`
                    }

                </div>
            </div>
        `;
    });
}

export function showLoader() {
    document.getElementById("loader").classList.remove("d-none");
    document.getElementById("app").classList.add("d-none");
}

export function hideLoader() {
    document.getElementById("loader").classList.add("d-none");
    document.getElementById("app").classList.remove("d-none");
}

export function setFavicon() {
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.href = "assets/img/favicon.png";
    document.head.appendChild(favicon);
}