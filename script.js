const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const proposalBox = document.getElementById("proposalBox");
const finalScreen = document.getElementById("finalScreen");
const message = document.getElementById("message");
const music = document.getElementById("music");
const callBtn = document.getElementById("callBtn");

/* NO button logic */
const noMessages = [
  "Are you sure? 🥺",
  "Laadoo please 😭",
  "Think again ❤️",
  "My heart says YES 💔",
  "I won’t accept no 🙈"
];

let noIndex = 0;

noBtn.addEventListener("click", () => {
  noBtn.innerText = noMessages[noIndex % noMessages.length];
  noIndex++;

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* YES button logic */
yesBtn.addEventListener("click", () => {
  proposalBox.style.display = "none";
  finalScreen.style.display = "block";

  music.volume = 0.6;
  music.play().catch(() => {});

  const text = `
<b>I love you, my baby girl ♥️</b><br>
And I will love you till the very last breath of my life — and even after that.<br><br>

I see our beautiful future together:<br>
a happy family,<br>
two lovely kids,<br>
and so many precious moments ahead. 😍<br><br>

I don’t want this marriage to exist only in my imagination.<br>
I want us to work together,<br>
grow together,<br>
and marry each other in the real world 🌍<br><br>

From the core of my heart 🫀<br>
From the aorta of my heart 💘<br>
From the arteries of my heart 😚<br>
From each and every cell of my body 💖<br><br>

<b>“I love you, my future wife ♥️”</b><br><br>

📞 <b>+91 8373038184</b><br><br>

Forever yours,<br>
<b>Your hubby 😁</b>
`;

  message.innerHTML = "";
  let i = 0;

  const typing = setInterval(() => {
    if (text[i] === "<") {
      const end = text.indexOf(">", i);
      message.innerHTML += text.slice(i, end + 1);
      i = end + 1;
    } else {
      message.innerHTML += text[i];
      i++;
    }

    if (i >= text.length) {
      clearInterval(typing);
      callBtn.style.display = "inline-block";
    }
  }, 35);
});

