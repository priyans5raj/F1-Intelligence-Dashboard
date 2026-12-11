/* =========================================
   RACE DATA
========================================= */

const raceData = {

    monaco: {

        name: "Monaco Grand Prix",

        details: "Circuit de Monaco · 57 laps",

        winner: "A. Rossi",

        fastestLap: "74.402s",

        drivers: "22",

        avgLap: "80.76s",

        finishingDrivers: [
            "A. Rossi",
            "F. Moretti",
            "D. Okafor",
            "O. Jensen",
            "G. Martin",
            "R. Costa",
            "L. Chen",
            "V. Shah",
            "T. Williams",
            "I. Novak",
            "P. Müller",
            "N. Patel",
            "Y. Kim",
            "M. Silva",
            "C. Silva",
            "J. Laurent",
            "S. Berg"
        ],

        finishingPositions: [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            21,
            22
        ],

        progressionDrivers: [
            "L. Chen",
            "E. Novak",
            "J. Laurent",
            "K. Ito",
            "D. Okafor",
            "H. Singh",
            "Y. Kim",
            "F. Moretti",
            "C. Silva",
            "M. Dubois"
        ],

        startPositions: [
            1,
            6,
            9,
            7,
            10,
            8,
            12,
            5,
            18,
            13
        ],

        finishPositions: [
            2,
            7,
            8,
            6,
            11,
            9,
            13,
            4,
            17,
            15
        ]

    },


    silverstone: {

        name: "British Grand Prix",

        details: "Silverstone Circuit · 52 laps",

        winner: "F. Moretti",

        fastestLap: "78.214s",

        drivers: "22",

        avgLap: "83.42s",

        finishingDrivers: [
            "F. Moretti",
            "A. Rossi",
            "D. Okafor",
            "L. Chen",
            "R. Costa",
            "G. Martin",
            "P. Müller",
            "N. Patel",
            "T. Williams",
            "I. Novak"
        ],

        finishingPositions: [
            1, 2, 3, 4, 5,
            6, 7, 8, 9, 10
        ],

        progressionDrivers: [
            "A. Rossi",
            "F. Moretti",
            "D. Okafor",
            "L. Chen",
            "R. Costa",
            "G. Martin",
            "P. Müller",
            "N. Patel"
        ],

        startPositions: [
            3, 1, 5, 8,
            6, 4, 12, 14
        ],

        finishPositions: [
            2, 1, 4, 6,
            5, 7, 10, 8
        ]

    },


    spa: {

        name: "Belgian Grand Prix",

        details: "Circuit de Spa-Francorchamps · 44 laps",

        winner: "D. Okafor",

        fastestLap: "71.892s",

        drivers: "22",

        avgLap: "76.33s",

        finishingDrivers: [
            "D. Okafor",
            "A. Rossi",
            "F. Moretti",
            "R. Costa",
            "L. Chen",
            "G. Martin",
            "N. Patel",
            "P. Müller",
            "T. Williams",
            "I. Novak"
        ],

        finishingPositions: [
            1, 2, 3, 4, 5,
            6, 7, 8, 9, 10
        ],

        progressionDrivers: [
            "D. Okafor",
            "A. Rossi",
            "F. Moretti",
            "R. Costa",
            "L. Chen",
            "G. Martin",
            "N. Patel",
            "P. Müller"
        ],

        startPositions: [
            5, 2, 4, 6,
            8, 7, 12, 10
        ],

        finishPositions: [
            1, 2, 3, 4,
            5, 6, 7, 8
        ]

    }

};


/* =========================================
   GET ELEMENTS
========================================= */

const raceSelect = document.getElementById("raceSelect");

const raceName = document.getElementById("raceName");

const raceDetails = document.getElementById("raceDetails");

const winner = document.getElementById("winner");

const fastestLap = document.getElementById("fastestLap");

const drivers = document.getElementById("drivers");

const avgLap = document.getElementById("avgLap");


/* =========================================
   CHART VARIABLES
========================================= */

let finishingChart = null;

let progressionChart = null;


/* =========================================
   CREATE FINISHING ORDER CHART
========================================= */

function createFinishingChart(data) {

    const canvas =
        document.getElementById("finishingOrderChart");

    if (finishingChart) {

        finishingChart.destroy();

    }


    finishingChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: data.finishingDrivers,

            datasets: [{

                data: data.finishingPositions,

                backgroundColor: "#ff2115",

                borderRadius: 1,

                barThickness: 19

            }]

        },

        options: {

            indexAxis: "x",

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

                        color: "#737887",

                        font: {
                            size: 9
                        },

                        maxRotation: 0,

                        minRotation: 0
                    },

                    grid: {
                        display: false
                    }
                },

                y: {

                    reverse: false,

                    min: 0,

                    max: 22,

                    ticks: {

                        color: "#737887",

                        stepSize: 6
                    },

                    grid: {

                        color: "#292a2e",

                        borderDash: [2, 4]
                    }
                }

            }

        }

    });

}


/* =========================================
   POSITION PROGRESSION CHART
========================================= */

function createProgressionChart(data) {

    const canvas =
        document.getElementById("positionProgressionChart");


    if (progressionChart) {

        progressionChart.destroy();

    }


    progressionChart = new Chart(canvas, {

        type: "line",

        data: {

            labels: data.progressionDrivers,

            datasets: [

                {

                    label: "Start",

                    data: data.startPositions,

                    borderColor: "#ffffff",

                    backgroundColor: "#ffffff",

                    pointBackgroundColor: "#ffffff",

                    pointBorderColor: "#4f8cff",

                    pointBorderWidth: 2,

                    pointRadius: 4,

                    borderWidth: 2,

                    tension: 0

                },

                {

                    label: "Finish",

                    data: data.finishPositions,

                    borderColor: "#4f8cff",

                    backgroundColor: "#4f8cff",

                    pointBackgroundColor: "#ffffff",

                    pointBorderColor: "#4f8cff",

                    pointBorderWidth: 2,

                    pointRadius: 4,

                    borderWidth: 2,

                    tension: 0

                }

            ]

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

                        color: "#737887",

                        font: {
                            size: 9
                        },

                        maxRotation: 0
                    },

                    grid: {

                        color: "#292a2e",

                        borderDash: [2, 4]
                    }

                },

                y: {

                    reverse: false,

                    min: 0,

                    max: 23,

                    ticks: {

                        color: "#737887",

                        stepSize: 6
                    },

                    grid: {

                        color: "#292a2e",

                        borderDash: [2, 4]
                    }

                }

            }

        }

    });

}


/* =========================================
   UPDATE PAGE
========================================= */

function updateRace(raceKey) {

    const data = raceData[raceKey];

    if (!data) return;


    raceName.textContent = data.name;

    raceDetails.textContent = data.details;

    winner.textContent = data.winner;

    fastestLap.textContent = data.fastestLap;

    drivers.textContent = data.drivers;

    avgLap.textContent = data.avgLap;


    createFinishingChart(data);

    createProgressionChart(data);

}


/* =========================================
   DROPDOWN EVENT
========================================= */

raceSelect.addEventListener("change", function () {

    updateRace(this.value);

});


/* =========================================
   INITIAL LOAD
========================================= */

updateRace("monaco");