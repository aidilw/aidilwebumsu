const darkToggle = document.getElementById("dark-toggle");
darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

const counters = document.querySelectorAll(".stat-angka");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = Math.ceil(target / 100);

        if (count < target) {
            counter.innerText = count + increment;
            setTimeout(updateCounter, 25);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});