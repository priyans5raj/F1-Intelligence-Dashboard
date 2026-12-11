/* =========================================================
   STRATEGY DISTRIBUTION
========================================================= */

const strategyCanvas = document.getElementById("strategyChart");

if (strategyCanvas) {

    const strategyCtx = strategyCanvas.getContext("2d");

    new Chart(strategyCtx, {

        type: "bar",

        data: {

            labels: [
                "1 stop",
                "2 stop"
            ],

            datasets: [

                {
                    data: [
                        0,
                        15
                    ],

                    backgroundColor: [
                        "#ffb400",
                        "#ffb400"
                    ],

                    borderWidth: 0,

                    barPercentage: 0.72,

                    categoryPercentage: 0.65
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
                            size: 17
                        }
                    }
                },


                y: {

                    min: 0,

                    max: 16,

                    ticks: {

                        stepSize: 4,

                        color: "#8993a7",

                        font: {
                            family: "Arial",
                            size: 16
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
   STOPS VS FINISH
========================================================= */

const finishCanvas = document.getElementById("finishChart");

if (finishCanvas) {

    const finishCtx = finishCanvas.getContext("2d");

    new Chart(finishCtx, {

        type: "bar",

        data: {

            labels: [
                "1 stop",
                "2 stop"
            ],

            datasets: [

                /* BAR */

                {

                    type: "bar",

                    data: [
                        0,
                        11
                    ],

                    backgroundColor: [
                        "#ff160d",
                        "#ff160d"
                    ],

                    borderWidth: 0,

                    barPercentage: 0.72,

                    categoryPercentage: 0.65

                },


                /* LINE */

                {

                    type: "line",

                    data: [
                        0,
                        11
                    ],

                    borderColor: "#00d8cf",

                    backgroundColor: "#00d8cf",

                    borderWidth: 1.5,

                    pointBackgroundColor: "#00d8cf",

                    pointBorderColor: "#ffffff",

                    pointBorderWidth: 1,

                    pointRadius: 3,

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

                        color: "#25282e",

                        borderDash: [
                            2,
                            4
                        ]
                    },

                    border: {
                        color: "#6d7178"
                    },

                    ticks: {

                        color: "#8993a7",

                        font: {

                            family: "Arial",

                            size: 17
                        }
                    }
                },


                y: {

                    min: 0,

                    max: 12,

                    ticks: {

                        stepSize: 3,

                        color: "#8993a7",

                        font: {

                            family: "Arial",

                            size: 16
                        }
                    },

                    grid: {

                        color: "#292c32",

                        borderDash: [
                            2,
                            4
                        ]
                    },

                    border: {
                        color: "#6d7178"
                    }
                }

            }

        }

    });

}