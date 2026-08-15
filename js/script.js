let mevcutSayfa = 1;

function sonrakiSayfa() {

    document.getElementById("sayfa" + mevcutSayfa).style.display = "none";

    mevcutSayfa++;

    if (mevcutSayfa > 15) {
        mevcutSayfa = 1;
    }

    let yeniSayfa = document.getElementById("sayfa" + mevcutSayfa);

    yeniSayfa.style.display = "block";

    yeniSayfa.classList.add("goster");

    setTimeout(function () {
        yeniSayfa.classList.remove("goster");
    }, 600);
}

function kalpOlustur() {

    const kalp = document.createElement("div");

    kalp.classList.add("kalp");

    kalp.innerHTML = "❤️";

    kalp.style.left = Math.random() * 100 + "%";

    kalp.style.fontSize = (15 + Math.random() * 20) + "px";

    document.getElementById("kalpler").appendChild(kalp);

    setTimeout(function () {
        kalp.remove();
    }, 5000);
}

setInterval(kalpOlustur, 800);

function muzigiBaslat() {
    const muzik = document.getElementById("muzik");

    muzik.play();
}

function finalKalpPatlamasi() {

    const sonSayfa = document.getElementById("sayfa15");
    const finalMesaj = document.getElementById("finalMesaj");

    sonSayfa.style.display = "none";

    for (let i = 0; i < 30; i++) {
        setTimeout(function () {
            kalpOlustur();
        }, i * 100);
    }

    setTimeout(function () {
        finalMesaj.classList.add("goster");
    }, 500);

    setTimeout(function () {
        finalMesaj.classList.remove("goster");
    }, 3500);

    setTimeout(function () {
        document.getElementById("sayfa1").style.display = "block";
        document.getElementById("sayfa1").classList.add("goster");

        setTimeout(function () {
            document.getElementById("sayfa1").classList.remove("goster");
        }, 600);

    }, 4000);
}