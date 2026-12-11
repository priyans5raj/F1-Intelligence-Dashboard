/* =========================================================
   GLOBAL CHART SETTINGS
========================================================= */

Chart.defaults.font.family = "Arial";
Chart.defaults.color = "#8993a7";


/* =========================================================
   HISTOGRAM
========================================================= */

const histogramCanvas =
    document.getElementById("histogramChart");

if (histogramCanvas) {

    const histogramCtx =
        histogramCanvas.getContext("2d");

    new Chart(histogramCtx, {

        type: "bar",

        data: {

            labels: [
                "74s",
                "76s",
                "77s",
                "79s",
                "80s",
                "82s",
                "83s",
                "85s",
                "86s",
                "88s",
                "89s",
                "91s"
            ],

            datasets: [

                {
                    data: [
                        12,
                        45,
                        180,
                        450,
                        700,
                        850,
                        760,
                        510,
                        230,
                        55,
                        8,
                        2
                    ],

                    backgroundColor: "#00cfc3",

                    borderWidth: 0,

                    barPercentage: 0.88,

                    categoryPercentage: 0.9
                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    backgroundColor: "#191a1e",

                    titleColor: "#ffffff",

                    bodyColor: "#b5bdcb",

                    borderColor: "#363941",

                    borderWidth: 1
                }

            },

            scales: {

                x: {

                    grid: {
                        display: false
                    },

                    border: {
                        color: "#6d7178"
                    },

                    ticks: {

                        color: "#8993a7",

                        font: {
                            family: "Arial",
                            size: 11
                        }
                    }

                },

                y: {

                    min: 0,

                    max: 1000,

                    ticks: {

                        stepSize: 250,

                        color: "#8993a7",

                        font: {
                            family: "Arial",
                            size: 13
                        }
                    },

                    grid: {
                        color: "#292c32"
                    },

                    border: {
                        color: "#6d7178"
                    }

                }

            }

        }

    });

}



/* =========================================================
   SCATTER / AVERAGE LAP VS FINISH
========================================================= */

const scatterCanvas =
    document.getElementById("scatterChart");

if (scatterCanvas) {

    const scatterCtx =
        scatterCanvas.getContext("2d");

    const scatterData = [

        { x: 78.0, y: 1 },
        { x: 80.5, y: 2 },
        { x: 81.0, y: 3 },
        { x: 82.0, y: 4 },
        { x: 83.0, y: 5 },
        { x: 82.5, y: 6 },
        { x: 84.0, y: 7 },
        { x: 83.5, y: 8 },
        { x: 82.8, y: 9 },
        { x: 85.0, y: 10 },
        { x: 84.2, y: 11 },
        { x: 83.7, y: 12 },
        { x: 85.5, y: 13 },
        { x: 84.7, y: 14 },
        { x: 86.0, y: 15 },
        { x: 83.9, y: 16 },
        { x: 85.0, y: 17 },
        { x: 84.4, y: 18 },
        { x: 86.2, y: 19 },
        { x: 83.2, y: 20 },
        { x: 84.5, y: 21 },
        { x: 81.8, y: 22 }

    ];


    new Chart(scatterCtx, {

        type: "scatter",

        data: {

            datasets: [

                {
                    data: scatterData,

                    backgroundColor: "#ff160d",

                    borderColor: "#ff160d",

                    pointRadius: 5,

                    pointHoverRadius: 7
                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    backgroundColor: "#191a1e",

                    titleColor: "#ffffff",

                    bodyColor: "#b5bdcb",

                    borderColor: "#363941",

                    borderWidth: 1
                }

            },

            scales: {

                x: {

                    min: 0,

                    max: 100,

                    ticks: {

                        stepSize: 25,

                        color: "#8993a7",

                        font: {
                            size: 13
                        }
                    },

                    grid: {
                        color: "#292c32"
                    },

                    border: {
                        color: "#6d7178"
                    }

                },

                y: {

                    min: 0,

                    max: 24,

                    reverse: false,

                    ticks: {

                        stepSize: 6,

                        color: "#8993a7",

                        font: {
                            size: 13
                        }
                    },

                    grid: {
                        color: "#292c32"
                    },

                    border: {
                        color: "#6d7178"
                    }

                }

            }

        }

    });

}