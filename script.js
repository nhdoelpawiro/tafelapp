// tafelapp
const tableForm = document.querySelector("#tableForm");
const tableInput = document.querySelector("#cardInput");
const tableOutput = document.querySelector("#tableOutput");

let number, question = 0, correct = 0, incorrect = 0, multiplier;

tableForm.addEventListener("submit", function (e) {
    e.preventDefault();

    number = Number(tableInput.value);
    question = 0;
    correct = 0;
    incorrect = 0;

    tableForm.hidden = true;
    showQuestion();
});

function showQuestion() {
    if (question === 10) {
        tableOutput.innerHTML = `
            <h6>Klaar!</h6>
            <p>Goed: ${correct} | Fout: ${incorrect}</p>
            <button id="restart" class="btn btn-secondary">Opnieuw</button>
        `;

        document.querySelector("#restart").onclick = function () {
            tableOutput.innerHTML = "";
            tableForm.hidden = false;
            tableInput.value = "";
        };

        return;
    }

    question++;
    multiplier = Math.ceil(Math.random() * 10);

    tableOutput.innerHTML = `
        <form id="answerForm">
            <p>Vraag ${question} van 10:</p>
            <p><strong>${number} x ${multiplier} = ?</strong></p>
            <input type="number" id="answer" class="form-control mb-2" required>
            <button class="btn btn-primary">Controleer</button>
        </form>
    `;

    document.querySelector("#answerForm").onsubmit = function (e) {
        e.preventDefault();

        if (Number(document.querySelector("#answer").value) === number * multiplier) {
            correct++;
            alert("Goed gedaan!");
        } else {
            incorrect++;
            alert("Fout! Het antwoord is " + number * multiplier);
        }

        showQuestion();
    };
};


const dimension = document.querySelector("#metricDimension");
const metricOutput = document.querySelector("#metricOutput");
const units = {
    "1d": [
        ["km", 1000], ["hm", 100], ["dam", 10],
        ["m", 1], ["dm", 0.1], ["cm", 0.01], ["mm", 0.001]
    ],
    "2d": [
        ["km²", 1000000], ["ha", 10000], ["dam²", 100],
        ["m²", 1], ["dm²", 0.01], ["cm²", 0.0001], ["mm²", 0.000001]
    ],
    "3d": [
        ["km³", 1000000000], ["hm³", 1000000], ["dam³", 1000],
        ["m³", 1], ["dm³", 0.001], ["cm³", 0.000001], ["mm³", 0.000000001]
    ]
};

let from, to, value, answer;

function newMetricQuestion() {
    let list = units[dimension.value];

    // starting unit
    from = list[Math.floor(Math.random() * list.length)];
    // target unit
    to = list[Math.floor(Math.random() * list.length)];

    while (to === from) {
        to = list[Math.floor(Math.random() * list.length)];
    }

    value = Math.ceil(Math.random() * 20);
    answer = value * from[1] / to[1];
    metricOutput.innerHTML = `
        <p class="alert alert-info">
            Zet <strong>${value} ${from[0]}</strong> om naar
            <strong>${to[0]}</strong>.
        </p>

        <form id="metricForm">
            <input type="number" step="any" id="metricAnswer"
                class="form-control mb-2"
                placeholder="Antwoord" required>

            <button class="btn btn-primary">Controleer</button>
        </form>
    `;

  const metricForm = document.querySelector("#metricForm");
  
    metricForm.onsubmit = function(e) {
        e.preventDefault();

        let userAnswer = Number(document.querySelector("#metricAnswer").value);

        if (Math.abs(userAnswer - answer) < 0.0000001) {
            metricOutput.innerHTML = `
                <p class="alert alert-success">Goed gedaan!</p>
            `;

            setTimeout(newMetricQuestion, 1000);
        } else {
            alert("Helaas, probeer opnieuw!");
        }
    };
}

dimension.onchange = newMetricQuestion;
newMetricQuestion();