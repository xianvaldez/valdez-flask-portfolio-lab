var speed = 1000;
var delay_time = 100 / speed;
var c_delay = 0;

inp_aspeed.addEventListener("change", vis_speed);

// Set animation speed
function vis_speed() {
    var array_speed = parseInt(inp_aspeed.value);

    switch (array_speed) {
        case 1:
            speed = 0.5;
            break;

        case 2:
            speed = 1;
            break;

        case 3:
            speed = 2;
            break;

        case 4:
            speed = 5;
            break;

        case 5:
            speed = 10;
            break;

        default:
            speed = 5;
    }

    delay_time = 100 / speed;
}

// Update array bars
function div_update(bar, height, color) {
    window.setTimeout(function () {
        if (!bar) {
            return;
        }

        var max_value = Math.max(
            ...div_sizes.map(function (number) {
                return Math.abs(number);
            }),
            1
        );

        var bar_height = Math.max(
            2,
            (Math.abs(height) / max_value) * 100
        );

        bar.style =
            "margin: 0 " + margin_size +
            "%; width: " +
            (100 / array_size - (2 * margin_size)) +
            "%; height: " + bar_height +
            "%; background-color: " + color + ";";

        bar.title = height;

    }, c_delay += delay_time);
}

// Re-enable controls after sorting
function enable_buttons() {
    window.setTimeout(function () {
        for (var i = 0; i < butts_algos.length; i++) {
            butts_algos[i].classList.remove("butt_locked");
            butts_algos[i].classList.remove("butt_selected");
            butts_algos[i].classList.add("butt_unselected");

            butts_algos[i].disabled = false;
        }

        inp_as.disabled = false;
        inp_aspeed.disabled = false;

        c_delay = 0;

    }, c_delay += delay_time);
}

// Set initial speed
vis_speed();
