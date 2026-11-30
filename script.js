// Each page only runs its own part.
// "if (can)" means: only do this if the page has a watering can.


// ===== 03 My Plant =====
const can = document.getElementById('can');

if (can) {
    const plant = document.getElementById('plant');
    const fill = document.getElementById('fill');
    const next = document.getElementById('next');
    const message = document.getElementById('message');
    let water = 0;

    can.addEventListener('click', function () {
        if (water < 5) {
            water = water + 1;

            // plant starts at 0.6 size and grows 0.1 each click
            plant.style.transform = 'scale(' + (0.6 + water * 0.1) + ')';
            fill.style.width = (water * 20) + '%';

            // tilt the can, then put it back
            can.classList.add('pour');
            setTimeout(function () {
                can.classList.remove('pour');
            }, 400);
        }

        if (water === 5) {
            message.textContent = 'It bloomed. Because you cared.';
            next.classList.remove('hidden');
        }
    });
}


// ===== 04 Storm =====
const umbrellaBtn = document.getElementById('umbrellaBtn');

if (umbrellaBtn) {
    const stage = document.getElementById('stage');

    umbrellaBtn.addEventListener('click', function () {
        stage.classList.toggle('covered');

        if (stage.classList.contains('covered')) {
            umbrellaBtn.textContent = 'Close umbrella';
        } else {
            umbrellaBtn.textContent = 'Open umbrella';
        }
    });
}


// ===== 05 Drought =====
const waterBtn = document.getElementById('waterBtn');

if (waterBtn) {
    const page = document.getElementById('droughtPage');
    const plant = document.getElementById('plant');
    const message = document.getElementById('message');

    waterBtn.addEventListener('click', function () {
        page.classList.add('watered');
        plant.classList.remove('dry');
        message.textContent = "Nobody's watching. Doesn't matter.";
    });
}
