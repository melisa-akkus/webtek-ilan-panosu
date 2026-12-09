// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem",
};

let ilanlar = [];
const ANAHTAR = "basvuracaklarim";

// Adım 7: listeyi localStorage'dan oku (yoksa ya da bozuksa boş dizi).
function listeyiOku() {
  try {
    const deger = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(deger) ? deger.map(Number) : [];
  } catch {
    return [];
  }
}
let liste = listeyiOku();

function listeyiYaz() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent =
    `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // Adım 7: listeye ekle / çıkar düğmesi
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  const listede = liste.includes(ilan.id);
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  li.classList.toggle("listede", listede);

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Adım 6: alan süzgeci ve arama birlikte çalışır.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar
    .filter((ilan) => secilenAlan === "" || ilan.alan === secilenAlan)
    .filter(
      (ilan) =>
        ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
        ilan.firma.toLocaleLowerCase("tr").includes(aranan),
    );

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
// Adım 7: olay delegasyonu, #ilanlar üzerinde tek dinleyici.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id); // dataset her zaman metin verir
  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);
  } else {
    liste.push(id);
  }
  listeyiYaz();
  sayaciGuncelle();
  suz();
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  sayaciGuncelle();
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
