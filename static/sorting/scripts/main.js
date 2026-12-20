var inp_as = document.getElementById("a_size");
var inp_aspeed = document.getElementById("a_speed");
var input_error = document.getElementById("input_error");

var butts_algos = document.querySelectorAll(".algos button");

var div_sizes = [];
var divs = [];
var margin_size = 0.5;
var array_size = 0;

var cont = document.getElementById("array_container");

cont.style.flexDirection = "row";

// Read and validate user input
function get_user_numbers() {
    var input = inp_as.value.trim();

    if (input === "") {
        input_error.textContent = "Please enter some numbers.";
        return null;
    }

    var values = input.split(",");

    if (values.some(function (value) {
        return value.trim() === "";
    })) {
        input_error.textContent =
            "Invalid input. Avoid empty values between commas.";
        return null;
    }

    var numbers = values.map(function (value) {
        return Number(value.trim());
    });

    if (numbers.some(function (number) {
        return !Number.isFinite(number);
    })) {
        input_error.textContent =
            "Invalid input. Please enter numbers separated by commas.";
        return null;
    }

    if (numbers.length < 2) {
        input_error.textContent =
            "Please enter at least two numbers.";
        return null;
    }

    if (numbers.length > 100) {
        input_error.textContent =
            "Please enter no more than 100 numbers.";
        return null;
    }

    if (numbers.some(function (number) {
        return Math.abs(number) > 1000000;
    })) {
        input_error.textContent =
            "Please enter numbers between -1,000,000 and 1,000,000.";
        return null;
    }

    input_error.textContent = "";
    return numbers;
}

// Display the entered numbers
function generate_array() {
    var numbers = get_user_numbers();

    if (numbers === null) {
        cont.innerHTML = "";
        div_sizes = [];
        divs = [];
        array_size = 0;
        return false;
    }

    cont.innerHTML = "";

    div_sizes = numbers.slice();
    divs = [];

    array_size = div_sizes.length;

    var max_value = Math.max(
        ...div_sizes.map(function (number) {
            return Math.abs(number);
        }),
        1
    );

    // Adjust bar spacing based on array size
    margin_size = array_size > 50 ? 0.1 :
                  array_size > 25 ? 0.25 : 0.5;

    for (var i = 0; i < array_size; i++) {
        var bar = document.createElement("div");

        divs[i] = bar;
        cont.appendChild(bar);

        var bar_height = Math.max(
            2,
            (Math.abs(div_sizes[i]) / max_value) * 100
        );

        bar.style =
            "margin: 0 " + margin_size +
            "%; width: " +
            (100 / array_size - (2 * margin_size)) +
            "%; height: " + bar_height +
            "%; background-color: blue;";

        bar.title = div_sizes[i];
    }

    return true;
}

// Update graph when input changes
inp_as.addEventListener("input", function () {
    generate_array();
});

// Initial graph
generate_array();

// Connect sorting buttons
for (var i = 0; i < butts_algos.length; i++) {
    butts_algos[i].addEventListener("click", runalgo);
}

// Disable controls during sorting
function disable_buttons() {
    for (var i = 0; i < butts_algos.length; i++) {
        butts_algos[i].classList = [];
        butts_algos[i].classList.add("butt_locked");
        butts_algos[i].disabled = true;
    }

    inp_as.disabled = true;
    inp_aspeed.disabled = true;
}

// Run selected algorithm
function runalgo() {
    if (!generate_array()) {
        return;
    }

    disable_buttons();

    this.classList.add("butt_selected");

    switch (this.innerHTML.trim()) {
        case "Bubble":
            Bubble();
            break;

        case "Selection":
            Selection_sort();
            break;

        case "Insertion":
            Insertion();
            break;

        case "Merge":
            Merge();
            break;

        case "Quick":
            Quick();
            break;
    }
}
