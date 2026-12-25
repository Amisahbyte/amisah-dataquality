// Isi tanggal mulai kerja Anda, contoh: "Available to start: 4 January 2027"
const AVAILABILITY = "";

const samples = [
  { name: "Accuracy", prompt: "Kapan Indonesia merdeka?",
    answer: "Indonesia memproklamasikan kemerdekaan pada 17 Agustus 1949.",
    verdict: "Fail: factual error. The proclamation was on 17 August 1945. 1949 is when the Netherlands recognised sovereignty." },
  { name: "Tone", prompt: "Tulis pesan izin tidak masuk kerja kepada atasan.",
    answer: "Bos, gue gak masuk hari ini ya.",
    verdict: "Fail: register too casual for a manager. Better: “Selamat pagi, Bapak/Ibu. Mohon izin, hari ini saya tidak dapat masuk kerja.”" },
  { name: "Context", prompt: "Apa arti “masuk angin”?",
    answer: "Artinya angin masuk ke dalam ruangan.",
    verdict: "Fail: too literal. It is an everyday Indonesian expression for feeling unwell, such as bloated, chilly or achy." }
];

const $ = id => document.getElementById(id);
let current = 0;

function setOpen(open) {
  $("verdict").hidden = !open;
  $("reveal").setAttribute("aria-expanded", open);
  $("reveal").textContent = open ? "Hide my verdict" : "Show my verdict";
}

function show(i) {
  current = i;
  ["prompt", "answer", "verdict"].forEach(k => $(k).textContent = samples[i][k]);
  [...$("tabs").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  setOpen(false);
}

samples.forEach((s, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = s.name;
  b.onclick = () => show(i);
  $("tabs").appendChild(b);
});
$("reveal").onclick = () => setOpen($("verdict").hidden);

if (AVAILABILITY) {
  $("availability").textContent = AVAILABILITY;
  $("availability").hidden = false;
}
show(current);
