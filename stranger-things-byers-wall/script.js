const wall = document.getElementById("wall");
const rows = ["ABCDEFGH", "IJKLMNOPQ", "RSTUVWXYZ"];
const colors = ["#ff4d4d", "#ffd700", "#00bfff", "#ff66cc", "#66ff99"];

/* CREATE WALL*/

rows.forEach(rowLetters => {
    const row = document.createElement("div");
    row.className = "row";

    rowLetters.split("").forEach(letter => {
        const box = document.createElement("div");
        box.className = "letter-box";

        const bulb = document.createElement("div");
        bulb.className = "bulb";
        bulb.dataset.letter = letter;

        const text = document.createElement("div");
        text.className = "letter";
        text.innerText = letter;

        // BULB ON TOP, LETTER BELOW
        box.appendChild(bulb);
        box.appendChild(text);
        row.appendChild(box);
    });

    wall.appendChild(row);
});

/* SOUND */
function playClick() {
    const audio = document.getElementById("clickSound");
    audio.currentTime = 0;
    audio.play();
}

/* RANDOM COLOR */
function randomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

/* BLINK EFFECT (MAIN MAGIC) */
function blinkBulb(bulb, duration = 5000) {
    const startTime = Date.now();

    const blinkInterval = setInterval(() => {
        const color = randomColor();

        // ON
        bulb.style.backgroundColor = color;
        bulb.style.boxShadow = `0 0 20px ${color}`;
        bulb.classList.add("active");
        playClick();

        // OFF
        setTimeout(() => {
            bulb.style.backgroundColor = "#222";
            bulb.style.boxShadow = "0 0 5px #fff2";
            bulb.classList.remove("active");
        }, 200);

        // STOP AFTER DURATION
        if (Date.now() - startTime > duration) {
            clearInterval(blinkInterval);
            bulb.style.backgroundColor = "#222";
            bulb.style.boxShadow = "0 0 5px #fff2";
            bulb.classList.remove("active");
        }
    }, 400); // blink speed
}

/* MESSAGE TRIGGER */

function lightUp() {
    const msg = document.getElementById("message").value.toUpperCase();
    if (!msg) return;

    // RESET ALL BULBS
    document.querySelectorAll(".bulb").forEach(b => {
        b.classList.remove("active");
        b.style.backgroundColor = "#222";
        b.style.boxShadow = "0 0 5px #fff2";
    });

    let index = 0;

    const letterInterval = setInterval(() => {
        if (index >= msg.length) {
            clearInterval(letterInterval);
            return;
        }

        const bulb = [...document.querySelectorAll(".bulb")]
            .find(b => b.dataset.letter === msg[index]);

        if (bulb) {
            blinkBulb(bulb, 2000); // BLINK FOR 5 SECONDS
        }

        index++;
    }, 600); // delay between letters
}

/* UPSIDE-DOWN GLITCH */

document.getElementById("glitchSwitch").addEventListener("click", () => {
    wall.classList.toggle("glitch");

    if (wall.classList.contains("glitch")) {
        const glitchInterval = setInterval(() => {
            if (!wall.classList.contains("glitch")) {
                clearInterval(glitchInterval);
                return;
            }
            wall.style.transform =
                `rotate(180deg) translate(${Math.random() * 10}px, ${Math.random() * 10}px)`;
        }, 100);
    } else {
        wall.style.transform = "";
    }
});
