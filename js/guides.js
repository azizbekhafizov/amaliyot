// 🔹 Maqolalar (mock data)
const guides = [
  {
    title: "Soxta yangiliklarni aniqlashning 5 usuli",
    desc: "Axborot oqimida haqiqatni ajratish uchun bu beshta oddiy bosqichni bajaring.",
    link: "#"
  },
  {
    title: "Manipulyatsiya usullari va ularni tanib olish",
    desc: "Media manipulyatsiya — sizning fikringizni boshqarish texnikasi. Uni qanday aniqlashni o‘rganing.",
    link: "#"
  },
  {
    title: "Internetda xavfsiz axborot almashish",
    desc: "Shaxsiy ma’lumotlaringizni himoya qilish va ishonchli manbalardan foydalanish qoidalari.",
    link: "#"
  },
  {
    title: "Ijtimoiy tarmoqlarda faktcheking",
    desc: "Har bir postni ishonchli manba orqali tekshirish — media madaniyatning asosiy belgisi.",
    link: "#"
  }
];

const guideList = document.getElementById("guideList");

guides.forEach(g => {
  const card = document.createElement("div");
  card.classList.add("guide-card");
  card.innerHTML = `
    <h4>${g.title}</h4>
    <p>${g.desc}</p>
    <a href="${g.link}" class="read-more">Batafsil o‘qish →</a>
  `;
  guideList.appendChild(card);
});
