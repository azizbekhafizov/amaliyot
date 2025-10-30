// js/video.js
const videoList = document.getElementById("videoList");

const videos = [
  {
    id: 1,
    title: "Soxta yangiliklarni aniqlash",
    desc: "Axborot ishonchliligini tekshirish usullari haqida video dars.",
    thumbnail: "assets/images/video1.jpg",
    url: "assets/videos/video1.mp4",
  },
  {
    id: 2,
    title: "Tanqidiy fikrlash asoslari",
    desc: "Media matnlarni tahlil qilish va ularni to‘g‘ri baholash bo‘yicha qo‘llanma.",
    thumbnail: "assets/images/video2.jpg",
    url: "assets/videos/video2.mp4",
  },
  {
    id: 3,
    title: "Axborot manbalarini tekshirish",
    desc: "Manbani baholash mezonlari va tekshirish vositalari.",
    thumbnail: "assets/images/video3.jpg",
    url: "assets/videos/video3.mp4",
  },
  {
    id: 4,
    title: "Media etikasi",
    desc: "Axborot tarqatishda mas’uliyat va axloqiy me’yorlar.",
    thumbnail: "assets/images/video4.jpg",
    url: "assets/videos/video4.mp4",
  },
];

videos.forEach(v => {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML = `
    <div class="video-thumb">
      <img src="${v.thumbnail}" alt="${v.title}">
      <div class="play-btn">▶</div>
    </div>
    <div class="video-info">
      <h4>${v.title}</h4>
      <p>${v.desc}</p>
      <button onclick="playVideo('${v.url}')">Ko‘rish</button>
    </div>
  `;
  videoList.appendChild(card);
});

function playVideo(url) {
  const win = window.open("", "_blank");
  win.document.write(`
    <title>Video ko‘rish</title>
    <video src="${url}" controls autoplay style="width:100%;height:100vh;object-fit:cover;background:#000"></video>
  `);
}
