/* ============================================================
   KODE ASLI KAMU (TIDAK DIUBAH)
============================================================ */

function Pemain(nama, energi) {
    this.nama = nama;
    this.energi = energi;

    this.makan = function(porsi) {
        this.energi += porsi;
        console.log(`Halo ${this.nama}, selamat makan`);
    };

    this.damage = function(attack) {
        this.energi -= attack;
        console.log(`Halo ${this.nama}, energi berkurang`);
    };

    setInterval(() => {
        console.log(this.energi++);
    }, 5000);
}

let pemain1 = new Pemain('Andi', 10);
let pemain2 = new Pemain('Donny', 11);


/* ============================================================
   GAME SYSTEM (DITAMBAHKAN)
============================================================ */

function updateHealth() {
    document.getElementById("p1health").style.width = pemain1.energi + "%";
    document.getElementById("p2health").style.width = pemain2.energi + "%";

    if (pemain1.energi <= 0) { document.getElementById("status").innerText = "🔥 Donny Menang!"; stopAll(); }
    if (pemain2.energi <= 0) { document.getElementById("status").innerText = "🔥 Andi Menang!"; stopAll(); }
}

function hitAnim(target) {
    target.classList.add("shake");
    setTimeout(() => target.classList.remove("shake"), 300);
}


/* ============================================================
   FLASH EFFECT
============================================================ */

function flashEffect() {
    document.body.classList.add("flash");
    setTimeout(() => document.body.classList.remove("flash"), 200);
}


/* ============================================================
   BLOOD EFFECT
============================================================ */

function bloodEffect() {
    const blood = document.createElement("div");
    blood.className = "blood";
    document.getElementById("bloodEffect").appendChild(blood);
    setTimeout(() => blood.remove(), 400);
}


/* ============================================================
   STAMINA SYSTEM
============================================================ */

let stamina1 = 100;
let stamina2 = 100;

function updateStamina() {
    document.getElementById("p1stamina").style.width = stamina1 + "%";
    document.getElementById("p2stamina").style.width = stamina2 + "%";
}

setInterval(() => {
    if (stamina1 < 100) stamina1 += 3;
    if (stamina2 < 100) stamina2 += 3;
    updateStamina();
}, 700);

function useStamina(player) {
    if (player === 1 && stamina1 >= 20) { stamina1 -= 20; return true; }
    if (player === 2 && stamina2 >= 20) { stamina2 -= 20; return true; }
    return false;
}


/* ============================================================
   ULTIMATE SKILL
============================================================ */

document.getElementById("ultiBtn").onclick = () => {
    if (stamina1 < 60) return;

    stamina1 -= 60;
    const layer = document.getElementById("ultimateLayer");
    layer.className = "ultimate";

    pemain2.damage(15);
    updateStamina();
    updateHealth();

    setTimeout(() => layer.classList.remove("ultimate"), 700);
};


/* ============================================================
   PLAYER BUTTONS
============================================================ */

document.getElementById("p1attack").onclick = () => {
    if (!useStamina(1)) return;

    pemain2.damage(5);
    hitAnim(document.getElementById("p2health"));
    flashEffect();
    bloodEffect();
    updateStamina();
    updateHealth();
};

document.getElementById("p2attack").onclick = () => {
    if (!useStamina(2)) return;

    pemain1.damage(5);
    hitAnim(document.getElementById("p1health"));
    flashEffect();
    bloodEffect();
    updateStamina();
    updateHealth();
};

document.getElementById("p1eat").onclick = () => {
    pemain1.makan(3);
    updateHealth();
};

document.getElementById("p2eat").onclick = () => {
    pemain2.makan(3);
    updateHealth();
};


/* ============================================================
   BOT AI (musuh menyerang sendiri)
============================================================ */

let botInterval = setInterval(() => {
    pemain1.damage(4);
    flashEffect();
    bloodEffect();
    hitAnim(document.getElementById("p1health"));
    updateHealth();
}, 3000);


/* ============================================================
   AUTO BATTLE MODE
============================================================ */

let autoOn = false;
let autoInterval;

document.getElementById("autoBtn").onclick = () => {
    autoOn = !autoOn;
    const btn = document.getElementById("autoBtn");

    if (autoOn) {
        btn.classList.add("auto-on");
        btn.innerText = "AUTO ON";

        autoInterval = setInterval(() => {
            pemain2.damage(4);
            flashEffect();
            bloodEffect();
            hitAnim(document.getElementById("p2health"));
            updateHealth();
        }, 2000);

    } else {
        btn.classList.remove("auto-on");
        btn.innerText = "AUTO BATTLE";
        clearInterval(autoInterval);
    }
};


/* ============================================================
   STOP ALL SYSTEM
============================================================ */

function stopAll() {
    clearInterval(botInterval);
    clearInterval(autoInterval);
}


/* ============================================================
   INIT
============================================================ */

updateHealth();
updateStamina();
