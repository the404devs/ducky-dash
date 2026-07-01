const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

//todo: potentially call api/v1/job and get file info from prusas

const PRUSA_URIS = {
    void: "./sample/status1.json",
    crush: "./sample/status2.json",
    sonic: "./sample/status3.json",
};

const ELEGOO_URIS = [
    "./sample/status4.json"
]


function fetchPrinterStatuses() {
    Object.keys(PRUSA_URIS).forEach(async (PRINTER) => {
        const response = await fetch(PRUSA_URIS[PRINTER]);

        if (!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`);
        }

        data = await response.json();
        console.log(data)
        populatePrinterStatus(PRINTER, data);
    });
}

function populatePrinterStatus(name, data) {
    const lancer = $(`div.card.${name}`);
    lancer.querySelector('.state').textContent = toTitleCase(data.printer.state);
}

function toTitleCase(str) {
    return str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

fetchPrinterStatuses();

