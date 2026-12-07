// plant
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
            plant.style.transform = 'scale(' + (1 + water * 0.08) + ')';
            fill.style.width = (water * 20) + '%';

            can.classList.add('pour');
            setTimeout(function () {
                can.classList.remove('pour');
            }, 400);
        }

        if (water === 5) {
            plant.src = 'assets/flower.png';
            plant.style.transform = 'scale(1)';
            message.textContent = 'It bloomed. Because you cared.';
            next.classList.remove('hidden');
        }
    });
}


// storm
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


// drought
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


// blend
const beYouBtn = document.getElementById('beYouBtn');

if (beYouBtn) {
    const myPlant = document.getElementById('myPlant');
    const message = document.getElementById('message');

    beYouBtn.addEventListener('click', function () {
        myPlant.classList.remove('greyed');
        myPlant.classList.remove('tilted');
        message.textContent = 'Standing out made it bloom again.';
    });
}


// fog
const fogArea = document.getElementById('fogArea');

if (fogArea) {
    fogArea.addEventListener('click', function () {
        fogArea.classList.add('clear');
    });
}
