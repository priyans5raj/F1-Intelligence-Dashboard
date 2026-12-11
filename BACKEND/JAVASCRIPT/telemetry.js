/* =========================================================
   TELEMETRY DATA
========================================================= */

const telemetryData = [

    {
        lap: 1,
        driver: "A. Rossi",
        race: "Monaco Grand Prix",
        lapTime: "78.421",
        sector1: "23.104",
        sector2: "28.912",
        sector3: "26.405",
        speed: 284,
        position: 1,
        tyre: "Soft"
    },

    {
        lap: 2,
        driver: "A. Rossi",
        race: "Monaco Grand Prix",
        lapTime: "77.842",
        sector1: "22.901",
        sector2: "28.604",
        sector3: "26.337",
        speed: 286,
        position: 1,
        tyre: "Soft"
    },

    {
        lap: 3,
        driver: "A. Rossi",
        race: "Monaco Grand Prix",
        lapTime: "77.621",
        sector1: "22.811",
        sector2: "28.492",
        sector3: "26.318",
        speed: 288,
        position: 1,
        tyre: "Soft"
    },

    {
        lap: 4,
        driver: "L. Chen",
        race: "Monaco Grand Prix",
        lapTime: "78.214",
        sector1: "23.012",
        sector2: "28.721",
        sector3: "26.481",
        speed: 282,
        position: 7,
        tyre: "Medium"
    },

    {
        lap: 5,
        driver: "L. Chen",
        race: "Monaco Grand Prix",
        lapTime: "77.912",
        sector1: "22.934",
        sector2: "28.512",
        sector3: "26.466",
        speed: 285,
        position: 7,
        tyre: "Medium"
    },

    {
        lap: 6,
        driver: "M. Silva",
        race: "British Grand Prix",
        lapTime: "91.304",
        sector1: "27.201",
        sector2: "36.412",
        sector3: "27.691",
        speed: 312,
        position: 15,
        tyre: "Hard"
    },

    {
        lap: 7,
        driver: "M. Silva",
        race: "British Grand Prix",
        lapTime: "90.921",
        sector1: "27.044",
        sector2: "36.201",
        sector3: "27.676",
        speed: 315,
        position: 15,
        tyre: "Hard"
    },

    {
        lap: 8,
        driver: "D. Okafor",
        race: "British Grand Prix",
        lapTime: "90.412",
        sector1: "26.801",
        sector2: "36.102",
        sector3: "27.509",
        speed: 318,
        position: 3,
        tyre: "Soft"
    },

    {
        lap: 9,
        driver: "D. Okafor",
        race: "British Grand Prix",
        lapTime: "89.984",
        sector1: "26.604",
        sector2: "35.921",
        sector3: "27.459",
        speed: 320,
        position: 3,
        tyre: "Soft"
    },

    {
        lap: 10,
        driver: "R. Costa",
        race: "Italian Grand Prix",
        lapTime: "83.204",
        sector1: "25.014",
        sector2: "32.104",
        sector3: "26.086",
        speed: 326,
        position: 6,
        tyre: "Medium"
    },

    {
        lap: 11,
        driver: "R. Costa",
        race: "Italian Grand Prix",
        lapTime: "82.914",
        sector1: "24.901",
        sector2: "31.912",
        sector3: "26.101",
        speed: 328,
        position: 6,
        tyre: "Medium"
    },

    {
        lap: 12,
        driver: "A. Rossi",
        race: "Italian Grand Prix",
        lapTime: "82.521",
        sector1: "24.701",
        sector2: "31.804",
        sector3: "26.016",
        speed: 331,
        position: 1,
        tyre: "Soft"
    },

    {
        lap: 13,
        driver: "A. Rossi",
        race: "Italian Grand Prix",
        lapTime: "82.204",
        sector1: "24.601",
        sector2: "31.702",
        sector3: "25.901",
        speed: 333,
        position: 1,
        tyre: "Soft"
    },

    {
        lap: 14,
        driver: "L. Chen",
        race: "Italian Grand Prix",
        lapTime: "83.104",
        sector1: "24.912",
        sector2: "32.101",
        sector3: "26.091",
        speed: 329,
        position: 7,
        tyre: "Hard"
    },

    {
        lap: 15,
        driver: "L. Chen",
        race: "Italian Grand Prix",
        lapTime: "82.804",
        sector1: "24.801",
        sector2: "31.912",
        sector3: "26.091",
        speed: 330,
        position: 7,
        tyre: "Hard"
    },

    {
        lap: 16,
        driver: "D. Okafor",
        race: "Monaco Grand Prix",
        lapTime: "78.014",
        sector1: "22.911",
        sector2: "28.701",
        sector3: "26.402",
        speed: 287,
        position: 3,
        tyre: "Medium"
    },

    {
        lap: 17,
        driver: "D. Okafor",
        race: "Monaco Grand Prix",
        lapTime: "77.721",
        sector1: "22.801",
        sector2: "28.601",
        sector3: "26.319",
        speed: 289,
        position: 3,
        tyre: "Medium"
    },

    {
        lap: 18,
        driver: "R. Costa",
        race: "British Grand Prix",
        lapTime: "90.721",
        sector1: "27.101",
        sector2: "36.012",
        sector3: "27.608",
        speed: 316,
        position: 6,
        tyre: "Hard"
    },

    {
        lap: 19,
        driver: "R. Costa",
        race: "British Grand Prix",
        lapTime: "90.401",
        sector1: "26.901",
        sector2: "35.901",
        sector3: "27.599",
        speed: 318,
        position: 6,
        tyre: "Hard"
    },

    {
        lap: 20,
        driver: "M. Silva",
        race: "Italian Grand Prix",
        lapTime: "83.612",
        sector1: "25.104",
        sector2: "32.402",
        sector3: "26.106",
        speed: 324,
        position: 15,
        tyre: "Medium"
    }

];


/* =========================================================
   TABLE
========================================================= */

const tableBody =
    document.getElementById("telemetryBody");


function renderTable(data) {

    tableBody.innerHTML = "";


    data.forEach(row => {

        const tr = document.createElement("tr");


        let tyreClass =
            row.tyre.toLowerCase();


        tr.innerHTML = `

            <td>${row.lap}</td>

            <td class="driver-cell">
                ${row.driver}
            </td>

            <td class="lap-time">
                ${row.lapTime}s
            </td>

            <td>
                ${row.sector1}s
            </td>

            <td>
                ${row.sector2}s
            </td>

            <td>
                ${row.sector3}s
            </td>

            <td class="speed">
                ${row.speed} km/h
            </td>

            <td>
                ${row.position}
            </td>

            <td>
                <span class="tyre ${tyreClass}">
                    ${row.tyre}
                </span>
            </td>

        `;


        tableBody.appendChild(tr);

    });

}


renderTable(telemetryData);


/* =========================================================
   FILTERS
========================================================= */

const raceFilter =
    document.getElementById("raceFilter");

const driverFilter =
    document.getElementById("driverFilter");

const searchInput =
    document.getElementById("telemetrySearch");


function filterData() {

    const race =
        raceFilter.value;

    const driver =
        driverFilter.value;

    const search =
        searchInput.value.toLowerCase().trim();


    const filtered =
        telemetryData.filter(row => {

            const raceMatch =
                race === "all" ||
                row.race === race;


            const driverMatch =
                driver === "all" ||
                row.driver === driver;


            const searchMatch =
                row.driver
                    .toLowerCase()
                    .includes(search);


            return (
                raceMatch &&
                driverMatch &&
                searchMatch
            );

        });


    renderTable(filtered);

    updateChart(filtered);

}


raceFilter.addEventListener(
    "change",
    filterData
);


driverFilter.addEventListener(
    "change",
    filterData
);


searchInput.addEventListener(
    "input",
    filterData
);


/* =========================================================
   CHART
========================================================= */

const chartCanvas =
    document.getElementById("telemetryChart");


const ctx =
    chartCanvas.getContext("2d");


let telemetryChart =
    new Chart(ctx, {

        type: "line",

        data: {

            labels: telemetryData.map(
                item => `Lap ${item.lap}`
            ),

            datasets: [

                {
                    label: "Lap Time",

                    data: telemetryData.map(
                        item =>
                            Number(item.lapTime)
                    ),

                    borderColor: "#00d8cf",

                    backgroundColor:
                        "rgba(0,216,207,0.08)",

                    borderWidth: 2,

                    pointRadius: 3,

                    pointHoverRadius: 5,

                    pointBackgroundColor:
                        "#00d8cf",

                    pointBorderColor:
                        "#ffffff",

                    tension: 0.25,

                    fill: true
                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            interaction: {

                intersect: false,

                mode: "index"

            },


            plugins: {

                legend: {

                    display: false

                },


                tooltip: {

                    backgroundColor:
                        "#191a1e",

                    titleColor:
                        "#ffffff",

                    bodyColor:
                        "#b5bdcb",

                    borderColor:
                        "#363941",

                    borderWidth: 1,

                    callbacks: {

                        label: function(context) {

                            return ` Lap Time: ${context.raw}s`;

                        }

                    }

                }

            },


            scales: {

                x: {

                    grid: {

                        color: "#25282e"

                    },

                    border: {

                        color: "#6d7178"

                    },

                    ticks: {

                        color: "#8993a7",

                        font: {

                            family: "Arial",

                            size: 12

                        }

                    }

                },


                y: {

                    grid: {

                        color: "#292c32"

                    },

                    border: {

                        color: "#6d7178"

                    },

                    ticks: {

                        color: "#8993a7",

                        font: {

                            family: "Arial",

                            size: 12

                        }

                    }

                }

            }

        }

    });


/* =========================================================
   UPDATE CHART
========================================================= */

function updateChart(data) {

    telemetryChart.data.labels =
        data.map(
            item => `Lap ${item.lap}`
        );


    telemetryChart.data.datasets[0].data =
        data.map(
            item => Number(item.lapTime)
        );


    telemetryChart.update();

}