let questions = [
    {
        type: "radio",
        text: "1. Який тег використовується для підключення JavaScript до HTML-сторінки?",
        options: ["<script>", "<js>", "<javascript>", "<link>"],
        correct: [0]
    },
    {
        type: "radio",
        text: "2. Який метод повертає елемент за значенням його атрибута id?",
        options: ["getElementsByName()", "getElementById()", "querySelectorAll()", "getElementsByTagName()"],
        correct: [1]
    },
    {
        type: "checkbox",
        text: "3. Які з наведених ключових слів використовуються для оголошення змінних у JavaScript?",
        options: ["let", "int", "const", "define"],
        correct: [0, 2]
    },
    {
        type: "checkbox",
        text: "4. Які з наведених подій є подіями миші?",
        options: ["click", "dblclick", "keydown", "mouseenter"],
        correct: [0, 1, 3]
    },
    {
        type: "select",
        text: "5. Який метод перетворює рядок у форматі JSON на об'єкт JavaScript?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"],
        correct: [1]
    },
    {
        type: "multiple",
        text: "6. Які методи повертають колекцію (кілька) елементів? (утримуйте Ctrl для вибору кількох)",
        options: ["getElementById()", "querySelectorAll()", "getElementsByClassName()", "querySelector()"],
        correct: [1, 2]
    },
    {
        type: "text",
        text: "7. Яка функція виводить повідомлення у вкладку Console браузера?",
        answers: ["console.log", "console.log()"]
    }
];

function esc(s) {
    return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderQuiz(container) {
    let html = "<form name=\"testForm\" id=\"testForm\">";

    questions.forEach(function (q, i) {
        let name = "pol" + i;
        html += "<div class=\"question\">";
        html += "<p class=\"q-text\">" + esc(q.text) + "</p>";

        if (q.type === "radio" || q.type === "checkbox") {
            q.options.forEach(function (opt, j) {
                html += "<label><input type=\"" + q.type + "\" name=\"" + name + "\" value=\"" + j + "\"> " + esc(opt) + "</label><br>";
            });
        } else if (q.type === "select") {
            html += "<select name=\"" + name + "\">";
            html += "<option value=\"\">-- оберіть відповідь --</option>";
            q.options.forEach(function (opt, j) {
                html += "<option value=\"" + j + "\">" + esc(opt) + "</option>";
            });
            html += "</select>";
        } else if (q.type === "multiple") {
            html += "<select name=\"" + name + "\" multiple size=\"4\">";
            q.options.forEach(function (opt, j) {
                html += "<option value=\"" + j + "\">" + esc(opt) + "</option>";
            });
            html += "</select>";
        } else if (q.type === "text") {
            html += "<input type=\"text\" name=\"" + name + "\" size=\"30\">";
        }

        html += "</div>";
    });

    html += "<input type=\"button\" id=\"finishBtn\" class=\"btn\" value=\"Завершити тестування\"> ";
    html += "<input type=\"reset\" id=\"resetBtn\" class=\"btn btn-gray\" value=\"Очистити\">";
    html += "</form>";
    html += "<div id=\"result\"></div>";

    container.innerHTML = html;

    let form = document.getElementById("testForm");
    document.getElementById("finishBtn").addEventListener("click", function () {
        Result(form);
    });
    document.getElementById("resetBtn").addEventListener("click", function () {
        document.getElementById("result").innerHTML = "";
    });
}

function getChosen(form, q, i) {
    let name = "pol" + i;
    let chosen = [];

    if (q.type === "radio" || q.type === "checkbox") {
        let items = document.getElementsByName(name);
        for (let j = 0; j < items.length; j++) {
            if (items[j].checked) chosen.push(parseInt(items[j].value));
        }
    } else if (q.type === "select" || q.type === "multiple") {
        let options = form[name].options;
        for (let j = 0; j < options.length; j++) {
            if (options[j].selected && options[j].value !== "") chosen.push(parseInt(options[j].value));
        }
    }

    return chosen;
}

function Result(form) {
    let total = 0;
    let maxTotal = 0;

    let table = "<h3>Результати тестування</h3>";
    table += "<table class=\"result-table\">";
    table += "<tr><th>№</th><th>Запитання</th><th>Обрані варіанти відповіді</th><th>Бал</th></tr>";

    questions.forEach(function (q, i) {
        let bal = 0;
        let answerText = "";

        if (q.type === "text") {
            let value = form["pol" + i].value.trim();
            answerText = value === "" ? "— немає відповіді —" : esc(value);
            if (q.answers.includes(value.toLowerCase())) bal = 1;
            maxTotal += 1;
        } else {
            let chosen = getChosen(form, q, i);
            chosen.forEach(function (j) {
                if (q.correct.includes(j)) bal += 1;
                else bal -= 1;
            });
            if (bal < 0) bal = 0;

            answerText = chosen.length === 0
                ? "— не обрано —"
                : chosen.map(function (j) { return esc(q.options[j]); }).join(", ");
            maxTotal += q.correct.length;
        }

        total += bal;
        table += "<tr><td>" + (i + 1) + "</td><td>" + esc(q.text.replace(/^\d+\.\s*/, "")) + "</td><td>" + answerText + "</td><td class=\"bal\">" + bal + "</td></tr>";
    });

    table += "</table>";
    table += "<p class=\"total\">Загальний бал: <b>" + total + "</b> з " + maxTotal + "</p>";

    let result = document.getElementById("result");
    result.innerHTML = table;
    result.scrollIntoView({ behavior: "smooth" });
}
