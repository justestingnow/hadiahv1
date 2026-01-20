function cekPassword() {
    const input = document.getElementById("password").value;
    const error = document.getElementById("error");
    const passwordBenar = "waw";

    if (input === passwordBenar) {
        const music = document.getElementById("bgMusic");

    // UNLOCK AUDIO (silent play)
    music.volume = 0;
    music.play().then(() => {
        music.pause();
        music.currentTime = 0;
        music.volume = 1;
    });
        document.getElementById("login").style.display = "none";
        document.getElementById("loading").style.display = "flex";

        // setelah loading 3 detik → ke kue
        setTimeout(tampilKue, 3000);
    } else {
        error.textContent = "Password salah 😝 coba lagi yaa";
    }
}

function tampilKue() {
    document.getElementById("loading").style.display = "none";
    document.getElementById("cakeScreen").style.display = "flex";

    mulaiCountdown();
}

function mulaiCountdown() {
    let hitung = 3;
    const countdownEl = document.getElementById("countdown");
    const music = document.getElementById("bgMusic");
    const nextBtn = document.getElementById("nextBtn");

    countdownEl.textContent = hitung;

    const timer = setInterval(() => {
        hitung--;
        countdownEl.textContent = hitung;

        if (hitung === 0) {
            clearInterval(timer);

            // matikan lilin
            document.getElementById("flame").classList.add("off");
            countdownEl.textContent = "";

            // mainkan musik
            music.currentTime = 0;
            music.play();

           // tampilkan tombol next SETELAH 40 DETIK
            setTimeout(() => {
                nextBtn.style.display = "block";
            }, 40000);
        }
    }, 1000);
}

function keSurat() {
    const music = document.getElementById("bgMusic");
    music.pause();
    music.currentTime = 0;

    document.getElementById("cakeScreen").style.display = "none";
    document.getElementById("letterScreen").style.display = "flex";

    ketikSurat();
}

function ketikSurat() {
    const text = `
Selamat ulang tahun sayaaanggg 🤍

Maaf aku belum bisa hadir disisimu saat ini dan
memberikan hadiah secara langsung...

Hadiah ini mungkin sederhana, bukan hadiah terindah, aneh malah...
tapi aku jamin ini dibuat dengan sepenuh hati dengan penuh juang
untuk tetap berusaha memberimu kata bahagia walaupun dari jauh...

Terima kasih sudah selalu bersamaku sampai sekarang...
bagi aku kamu adalah orang paling spesial dihidup aku.

aku gaa jago ngetik surat hehe, jadi mungkin sisanya
aku ungkapin waktu kita ngobrol nanti...

Semoga cantiknya aku sehat selalu,dijauhkan dari penyakit dan marabahaya,
bahagianya lebih banyak dari sedihnya, dan panjang umur serta menua bersamaku...

im only yours n youre only mine...    
lofyyyuuu bangettt🤍
`;

    const el = document.getElementById("letterText");
    el.textContent = "";
    let i = 0;

    const typing = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i >= text.length) clearInterval(typing);
    }, 40);
}
