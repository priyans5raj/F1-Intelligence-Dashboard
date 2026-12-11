/* =========================================
   DRIVER DATA
========================================= */

const driverData = {

    rossi: {
        name: "A. Rossi",
        team: "Scuderia Nord",
        start: 1,
        finish: 1,
        points: 23,
        pits: 9,
        fastest: "74.402s",
        lapAverage: 78.2,
        tyreSoft: 78,
        tyreMedium: 80
    },

    chen: {
        name: "L. Chen",
        team: "Apex Racing",
        start: 8,
        finish: 7,
        points: 5,
        pits: 7,
        fastest: "75.104s",
        lapAverage: 79.1,
        tyreSoft: 79,
        tyreMedium: 81
    },

    silva: {
        name: "M. Silva",
        team: "Pinnacle Racing",
        start: 15,
        finish: 16,
        points: 0,
        pits: 8,
        fastest: "77.220s",
        lapAverage: 81.3,
        tyreSoft: 81,
        tyreMedium: 83
    },

    novak: {
        name: "E. Novak",
        team: "Atlas GP",
        start: 10,
        finish: 10,
        points: 0,
        pits: 6,
        fastest: "76.502s",
        lapAverage: 80.1,
        tyreSoft: 80,
        tyreMedium: 82
    },

    williams: {
        name: "T. Williams",
        team: "Pinnacle Racing",
        start: 7,
        finish: 9,
        points: 0,
        pits: 8,
        fastest: "76.882s",
        lapAverage: 80.7,
        tyreSoft: 80,
        tyreMedium: 82
    },

    patel: {
        name: "N. Patel",
        team: "Atlas GP",
        start: 14,
        finish: 12,
        points: 0,
        pits: 7,
        fastest: "77.001s",
        lapAverage: 81.0,
        tyreSoft: 81,
        tyreMedium: 82
    },

    laurent: {
        name: "J. Laurent",
        team: "Vector GP",
        start: 13,
        finish: 15,
        points: 0,
        pits: 8,
        fastest: "77.420s",
        lapAverage: 81.5,
        tyreSoft: 81,
        tyreMedium: 83
    },

    costa: {
        name: "R. Costa",
        team: "Apex Racing",
        start: 6,
        finish: 6,
        points: 8,
        pits: 7,
        fastest: "75.302s",
        lapAverage: 79.4,
        tyreSoft: 79,
        tyreMedium: 81
    },

    ito: {
        name: "K. Ito",
        team: "Vector GP",
        start: 16,
        finish: 14,
        points: 0,
        pits: 8,
        fastest: "77.002s",
        lapAverage: 81.1,
        tyreSoft: 81,
        tyreMedium: 83
    },

    berg: {
        name: "S. Berg",
        team: "Scuderia Nord",
        start: 22,
        finish: 22,
        points: 0,
        pits: 9,
        fastest: "78.204s",
        lapAverage: 82.2,
        tyreSoft: 82,
        tyreMedium: 84
    },

    okafor: {
        name: "D. Okafor",
        team: "Pinnacle Racing",
        start: 5,
        finish: 3,
        points: 17,
        pits: 8,
        fastest: "75.002s",
        lapAverage: 79.0,
        tyreSoft: 79,
        tyreMedium: 81
    },

    muller: {
        name: "P. Müller",
        team: "Atlas GP",
        start: 12,
        finish: 11,
        points: 0,
        pits: 7,
        fastest: "76.202s",
        lapAverage: 80.4,
        tyreSoft: 80,
        tyreMedium: 82
    },

    singh: {
        name: "H. Singh",
        team: "Vector GP",
        start: 18,
        finish: 17,
        points: 0,
        pits: 8,
        fastest: "77.801s",
        lapAverage: 81.8,
        tyreSoft: 81,
        tyreMedium: 83
    },

    martin: {
        name: "G. Martin",
        team: "Apex Racing",
        start: 4,
        finish: 5,
        points: 11,
        pits: 7,
        fastest: "75.402s",
        lapAverage: 79.6,
        tyreSoft: 79,
        tyreMedium: 81
    },

    kim: {
        name: "Y. Kim",
        team: "Pinnacle Racing",
        start: 13,
        finish: 13,
        points: 0,
        pits: 8,
        fastest: "76.902s",
        lapAverage: 80.9,
        tyreSoft: 80,
        tyreMedium: 82
    },

    carter: {
        name: "B. Carter",
        team: "Atlas GP",
        start: 19,
        finish: 18,
        points: 0,
        pits: 8,
        fastest: "78.102s",
        lapAverage: 82.0,
        tyreSoft: 82,
        tyreMedium: 84
    },

    moretti: {
        name: "F. Moretti",
        team: "Pinnacle Racing",
        start: 3,
        finish: 2,
        points: 20,
        pits: 7,
        fastest: "74.702s",
        lapAverage: 78.7,
        tyreSoft: 79,
        tyreMedium: 80
    },

    inovak: {
        name: "I. Novak",
        team: "Atlas GP",
        start: 10,
        finish: 10,
        points: 0,
        pits: 7,
        fastest: "76.602s",
        lapAverage: 80.2,
        tyreSoft: 80,
        tyreMedium: 82
    },

    csilva: {
        name: "C. Silva",
        team: "Vector GP",
        start: 20,
        finish: 20,
        points: 0,
        pits: 9,
        fastest: "78.502s",
        lapAverage: 82.4,
        tyreSoft: 82,
        tyreMedium: 84
    }

};


/* =========================================
   SELECT ELEMENTS
========================================= */

const driverSelect =
    document.getElementById("driverSelect");

const driverName =
    document.getElementById("driverName");

const driverTeam =
    document.getElementById("driverTeam");

const startFinish =
    document.getElementById("startFinish");

const positionChange =
    document.getElementById("positionChange");

const points =
    document.getElementById("points");

const pitStops =
    document.getElementById("pitStops");

const fastestLap =
    document.getElementById("fastestLap");


/* =========================================
   LAP DATA
========================================= */

const lapLabels = [
    1, 3, 5, 7, 9, 11, 13, 14,
    17, 20, 23, 26, 29, 32, 35,
    38, 41, 44, 47, 50, 53, 57
];

const lapValues = [
    76.4,
    77.2,
    77.5,
    77.0,
    76.1,
    75.0,
    74.5,
    74.2,
    75.7,
    76.5,
    78.0,
    79.0,
    77.8,
    76.2,
    75.8,
    76.8,
    78.5,
    79.3,
    78.1,
    77.5,
    77.8,
    79.2
];


/* =========================================
   LAP TIME CHART
========================================= */

const lapTimeChart =
    new Chart(
        document.getElementById("lapTimeChart"),
        {
            type: "line",

            data: {

                labels: lapLabels,

                datasets: [{

                    data: lapValues,

                    borderColor: "#ff2115",

                    backgroundColor:
                        "rgba(255,33,21,0.12)",

                    fill: true,

                    pointRadius: 0,

                    borderWidth: 1.5,

                    tension: 0.35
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
                            color: "#292a2e"
                        }
                    },

                    y: {

                        min: 72.402,

                        max: 82.31,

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


/* =========================================
   TYRE CHART
========================================= */

const tyreChart =
    new Chart(
        document.getElementById("tyreChart"),
        {
            type: "bar",

            data: {

                labels: [
                    "Soft",
                    "Medium"
                ],

                datasets: [{

                    data: [78, 80],

                    backgroundColor: "#00cfc3",

                    borderWidth: 0,

                    barPercentage: 0.65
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
                            color: "#b0b2ba",

                            font: {
                                size: 18
                            }
                        },

                        grid: {
                            display: false
                        }
                    },

                    y: {

                        min: 0,

                        max: 82,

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


/* =========================================
   UPDATE DRIVER
========================================= */

function updateDriver() {

    const selected =
        driverSelect.value;

    const driver =
        driverData[selected];

    if (!driver) return;


    driverName.textContent =
        driver.name;

    driverTeam.textContent =
        driver.team + " · Monaco Grand Prix";


    startFinish.textContent =
        driver.start + "→" + driver.finish;


    const change =
        driver.start - driver.finish;

    positionChange.textContent =
        change;


    points.textContent =
        driver.points;


    pitStops.textContent =
        driver.pits;


    fastestLap.textContent =
        driver.fastest;


    /* Update tyre chart */

    tyreChart.data.datasets[0].data = [
        driver.tyreSoft,
        driver.tyreMedium
    ];

    tyreChart.update();
}


/* =========================================
   DROPDOWN EVENT
========================================= */

driverSelect.addEventListener(
    "change",
    updateDriver
);