/* =====================================================
   HOMEPAGE SLIDESHOW
===================================================== */

let slides = document.querySelectorAll(".slide");
let controls = document.querySelectorAll(".slide-line");

let currentSlide = 0;

function changeSlide(index) {

    if (!slides.length) {
        return;
    }

    slides[currentSlide].classList.remove("active");

    if (controls.length) {
        controls[currentSlide].classList.remove("active");
    }

    currentSlide = index;

    slides[currentSlide].classList.add("active");

    if (controls.length) {
        controls[currentSlide].classList.add("active");
    }
}


/* Automatic slideshow */

if (slides.length > 0) {

    setInterval(function () {

        let nextSlide = currentSlide + 1;

        if (nextSlide >= slides.length) {
            nextSlide = 0;
        }

        changeSlide(nextSlide);

    }, 5000);
}


/* Clickable slideshow lines */

controls.forEach(function (control) {

    control.addEventListener("click", function () {

        let index = Number(this.dataset.slide);

        changeSlide(index);

    });

});



/* =====================================================
   F1 OVERVIEW DATA
===================================================== */

const f1Data = [

    {
        race: "Monaco Grand Prix",
        driver: "A. Rossi",
        team: "Scuderia Nord",
        tyre: "Soft",
        start: 1,
        finish: 1,
        points: 23,
        laps: 78,
        pitStops: 2,
        fastestLap: 74.402
    },

    {
        race: "Monaco Grand Prix",
        driver: "L. Chen",
        team: "Apex Racing",
        tyre: "Medium",
        start: 8,
        finish: 7,
        points: 5,
        laps: 78,
        pitStops: 3,
        fastestLap: 76.210
    },

    {
        race: "Monaco Grand Prix",
        driver: "M. Silva",
        team: "Vector GP",
        tyre: "Hard",
        start: 15,
        finish: 15,
        points: 0,
        laps: 77,
        pitStops: 2,
        fastestLap: 78.410
    },

    {
        race: "Monaco Grand Prix",
        driver: "E. Novak",
        team: "Orion Motorsport",
        tyre: "Medium",
        start: 22,
        finish: 22,
        points: 0,
        laps: 76,
        pitStops: 3,
        fastestLap: 79.120
    },

    {
        race: "Monaco Grand Prix",
        driver: "T. Williams",
        team: "Pinnacle Racing",
        tyre: "Soft",
        start: 7,
        finish: 9,
        points: 0,
        laps: 78,
        pitStops: 3,
        fastestLap: 75.890
    },

    {
        race: "Monaco Grand Prix",
        driver: "N. Patel",
        team: "Atlas GP",
        tyre: "Hard",
        start: 14,
        finish: 12,
        points: 0,
        laps: 77,
        pitStops: 2,
        fastestLap: 77.300
    },

    {
        race: "Monaco Grand Prix",
        driver: "J. Laurent",
        team: "Scuderia Nord",
        tyre: "Medium",
        start: 21,
        finish: 20,
        points: 0,
        laps: 76,
        pitStops: 3,
        fastestLap: 80.100
    },

    {
        race: "Monaco Grand Prix",
        driver: "R. Costa",
        team: "Apex Racing",
        tyre: "Soft",
        start: 6,
        finish: 6,
        points: 8,
        laps: 78,
        pitStops: 2,
        fastestLap: 75.100
    },

    {
        race: "Monaco Grand Prix",
        driver: "K. Ito",
        team: "Vector GP",
        tyre: "Medium",
        start: 13,
        finish: 14,
        points: 0,
        laps: 77,
        pitStops: 3,
        fastestLap: 78.900
    },

    {
        race: "Monaco Grand Prix",
        driver: "S. Berg",
        team: "Orion Motorsport",
        tyre: "Hard",
        start: 20,
        finish: 22,
        points: 0,
        laps: 75,
        pitStops: 3,
        fastestLap: 81.200
    },

    {
        race: "Monaco Grand Prix",
        driver: "D. Okafor",
        team: "Pinnacle Racing",
        tyre: "Soft",
        start: 5,
        finish: 3,
        points: 17,
        laps: 78,
        pitStops: 2,
        fastestLap: 74.800
    },

    {
        race: "Monaco Grand Prix",
        driver: "P. Müller",
        team: "Atlas GP",
        tyre: "Medium",
        start: 12,
        finish: 11,
        points: 0,
        laps: 77,
        pitStops: 2,
        fastestLap: 77.900
    }

];



/* =====================================================
   GET FILTERS
===================================================== */

const raceFilter = document.getElementById("raceFilter");
const driverFilter = document.getElementById("driverFilter");
const teamFilter = document.getElementById("teamFilter");
const tyreFilter = document.getElementById("tyreFilter");



/* =====================================================
   CHART REFERENCES
===================================================== */

let finishingChart = null;
let startFinishChart = null;
let pointsChart = null;
let positionChart = null;



/* =====================================================
   FILTER DATA
===================================================== */

function getFilteredData() {

    let filteredData = [...f1Data];


    if (
        raceFilter &&
        raceFilter.value !== "All Races"
    ) {

        filteredData = filteredData.filter(function (item) {

            return item.race === raceFilter.value;

        });

    }


    if (
        driverFilter &&
        driverFilter.value !== "All Drivers"
    ) {

        filteredData = filteredData.filter(function (item) {

            return item.driver === driverFilter.value;

        });

    }


    if (
        teamFilter &&
        teamFilter.value !== "All Teams"
    ) {

        filteredData = filteredData.filter(function (item) {

            return item.team === teamFilter.value;

        });

    }


    if (
        tyreFilter &&
        tyreFilter.value !== "All Tyres"
    ) {

        filteredData = filteredData.filter(function (item) {

            return item.tyre === tyreFilter.value;

        });

    }


    return filteredData;
}



/* =====================================================
   UPDATE STATISTICS CARDS
===================================================== */

function updateStatistics(data) {

    const cards = document.querySelectorAll(".stat-card");

    if (cards.length < 6) {
        return;
    }


    /* Races covered */

    const races = new Set(
        data.map(item => item.race)
    );

    cards[0]
        .querySelector(".stat-value")
        .textContent = races.size;


    /* Drivers tracked */

    const drivers = new Set(
        data.map(item => item.driver)
    );

    cards[1]
        .querySelector(".stat-value")
        .textContent = drivers.size;


    /* Lap records */

    const totalLaps = data.reduce(
        (sum, item) => sum + item.laps,
        0
    );

    cards[2]
        .querySelector(".stat-value")
        .textContent =
        totalLaps.toLocaleString();


    /* Average pit stops */

    let avgPitStops = 0;

    if (data.length > 0) {

        avgPitStops =
            data.reduce(
                (sum, item) => sum + item.pitStops,
                0
            ) / data.length;

    }

    cards[3]
        .querySelector(".stat-value")
        .textContent =
        avgPitStops.toFixed(2);


    /* Fastest lap */

    let fastestLap = 0;

    if (data.length > 0) {

        fastestLap =
            Math.min(
                ...data.map(item => item.fastestLap)
            );

    }

    cards[4]
        .querySelector(".stat-value")
        .textContent =
        fastestLap
            ? fastestLap.toFixed(3) + "s"
            : "—";


    /* Average finish */

    let avgFinish = 0;

    if (data.length > 0) {

        avgFinish =
            data.reduce(
                (sum, item) => sum + item.finish,
                0
            ) / data.length;

    }

    cards[5]
        .querySelector(".stat-value")
        .textContent =
        avgFinish
            ? avgFinish.toFixed(1)
            : "—";
}



/* =====================================================
   DESTROY OLD CHARTS
===================================================== */

function destroyCharts() {

    if (finishingChart) {
        finishingChart.destroy();
    }

    if (startFinishChart) {
        startFinishChart.destroy();
    }

    if (pointsChart) {
        pointsChart.destroy();
    }

    if (positionChart) {
        positionChart.destroy();
    }

}



/* =====================================================
   UPDATE CHARTS
===================================================== */

function updateCharts(data) {

    destroyCharts();


    const finishingCanvas =
        document.getElementById("finishingChart");

    const startFinishCanvas =
        document.getElementById("startFinishChart");

    const pointsCanvas =
        document.getElementById("pointsChart");

    const positionCanvas =
        document.getElementById("positionChart");


    if (!finishingCanvas) {
        return;
    }



    /* =========================================
       1. FINISHING POSITION
    ========================================= */

    finishingChart = new Chart(
        finishingCanvas,
        {

            type: "bar",

            data: {

                labels: data.map(
                    item => item.driver
                ),

                datasets: [{

                    data: data.map(
                        item => item.finish
                    ),

                    backgroundColor: "#ff2115",

                    borderRadius: 3,

                    barThickness: 16

                }]

            },

            options: {

                indexAxis: "y",

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    x: {

                        reverse: true,

                        min: 0,

                        max: 22,

                        ticks: {
                            color: "#737887"
                        },

                        grid: {
                            color: "#292a2e"
                        }

                    },

                    y: {

                        ticks: {
                            color: "#a3a6ae"
                        },

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }
    );



    /* =========================================
       2. START VS FINISH
    ========================================= */

    if (startFinishCanvas) {

        startFinishChart = new Chart(
            startFinishCanvas,
            {

                type: "line",

                data: {

                    labels: data.map(
                        item => item.driver
                    ),

                    datasets: [

                        {

                            label: "Start",

                            data: data.map(
                                item => item.start
                            ),

                            borderColor: "#00cfc3",

                            backgroundColor: "#00cfc3",

                            pointRadius: 4,

                            tension: 0

                        },

                        {

                            label: "Finish",

                            data: data.map(
                                item => item.finish
                            ),

                            borderColor: "#ff2115",

                            backgroundColor: "#ff2115",

                            pointRadius: 4,

                            tension: 0

                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    plugins: {

                        legend: {

                            position: "bottom",

                            labels: {
                                color: "#8d919b"
                            }

                        }

                    },

                    scales: {

                        x: {

                            ticks: {
                                color: "#737887"
                            },

                            grid: {
                                color: "#292a2e"
                            }

                        },

                        y: {

                            min: 0,

                            max: 22,

                            reverse: true,

                            ticks: {
                                color: "#737887"
                            },

                            grid: {
                                color: "#292a2e"
                            }

                        }

                    }

                }

            }
        );

    }



    /* =========================================
       3. POINTS SCORED
    ========================================= */

    if (pointsCanvas) {

        pointsChart = new Chart(
            pointsCanvas,
            {

                type: "bar",

                data: {

                    labels: data.map(
                        item => item.driver
                    ),

                    datasets: [{

                        data: data.map(
                            item => item.points
                        ),

                        backgroundColor: "#ffb000",

                        borderRadius: 3,

                        barPercentage: 0.75

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            display: false
                        }

                    },

                    scales: {

                        x: {

                            ticks: {
                                color: "#737887"
                            },

                            grid: {
                                display: false
                            }

                        },

                        y: {

                            beginAtZero: true,

                            ticks: {
                                color: "#737887"
                            },

                            grid: {
                                color: "#292a2e"
                            }

                        }

                    }

                }

            }
        );

    }



    /* =========================================
       4. POSITION GAIN / LOSS
    ========================================= */

    if (positionCanvas) {

        positionChart = new Chart(
            positionCanvas,
            {

                type: "bar",

                data: {

                    labels: data.map(
                        item => item.driver
                    ),

                    datasets: [{

                        data: data.map(
                            item =>
                                item.start - item.finish
                        ),

                        backgroundColor:
                            function(context) {

                                const value =
                                    context.dataset.data[
                                        context.dataIndex
                                    ];

                                return value >= 0
                                    ? "#00cfc3"
                                    : "#ff2115";

                            },

                        borderRadius: 2,

                        barPercentage: 0.7

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            display: false
                        }

                    },

                    scales: {

                        x: {

                            ticks: {
                                color: "#737887"
                            },

                            grid: {
                                display: false
                            }

                        },

                        y: {

                            ticks: {

                                color: "#737887",

                                stepSize: 1

                            },

                            grid: {
                                color: "#292a2e"
                            }

                        }

                    }

                }

            }
        );

    }

}



/* =====================================================
   UPDATE DRIVER RESULTS TABLE
===================================================== */

function updateDriverTable(data) {

    const table =
        document.querySelector(".results-table");

    if (!table) {
        return;
    }


    /* Keep header */

    table.innerHTML = `

        <div class="table-row table-head">

            <div>DRIVER</div>
            <div>TEAM</div>
            <div>START</div>
            <div>FINISH</div>
            <div>CHANGE</div>
            <div>POINTS</div>

        </div>

    `;


    data.forEach(function(item) {

        const change =
            item.start - item.finish;


        const changeClass =
            change >= 0
                ? "positive"
                : "negative";


        const changeText =
            change > 0
                ? "+" + change
                : change;


        table.innerHTML += `

            <div class="table-row">

                <div class="driver-name">
                    ${item.driver}
                </div>

                <div>
                    ${item.team}
                </div>

                <div>
                    ${item.start}
                </div>

                <div>
                    ${item.finish}
                </div>

                <div class="change ${changeClass}">
                    ${changeText}
                </div>

                <div class="points">
                    ${item.points}
                </div>

            </div>

        `;

    });


    if (data.length === 0) {

        table.innerHTML += `

            <div class="table-row">

                <div style="grid-column: 1 / -1; text-align:center;">
                    No data available for this filter combination.
                </div>

            </div>

        `;

    }

}



/* =====================================================
   MAIN DASHBOARD UPDATE
===================================================== */

function updateDashboard() {

    const filteredData =
        getFilteredData();


    updateStatistics(filteredData);

    updateCharts(filteredData);

    updateDriverTable(filteredData);

}



/* =====================================================
   FILTER EVENTS
===================================================== */

if (raceFilter) {

    raceFilter.addEventListener(
        "change",
        updateDashboard
    );

}


if (driverFilter) {

    driverFilter.addEventListener(
        "change",
        updateDashboard
    );

}


if (teamFilter) {

    teamFilter.addEventListener(
        "change",
        updateDashboard
    );

}


if (tyreFilter) {

    tyreFilter.addEventListener(
        "change",
        updateDashboard
    );

}



/* =====================================================
   INITIAL DASHBOARD LOAD
===================================================== */

if (
    document.getElementById("finishingChart")
) {

    updateDashboard();

}