const SUPABASE_URL = "https://wfdkdyzwobvpygxscexh.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_T2D-Tp3MQey65o4PJrS2Gw_Ha6-4htr";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", async function () {

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorMessage = document.getElementById("loginError");
    errorMessage.textContent = "Checking login...❤️";
    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            errorMessage.textContent = "Wrong email or password. Try again ❤️";
            console.error("Supabase login error:", error.message);
            return;
        }

        console.log("Supabase login successful!");

        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("passwordScreen").style.display = "flex";

        errorMessage.textContent = "";
          
        const { data: backgroundData, error: backgroundError } =
               await supabaseClient.storage
                 .from("birthday-private")
                 .createSignedUrl("cover.jpeg", 3600);

        if (!backgroundError) {
             const hero = document.getElementById("hero");
             hero.style.backgroundImage =
                `url("${backgroundData.signedUrl}")`;

             hero.style.backgroundSize = "cover";
             hero.style.backgroundPosition = "center";
             hero.style.backgroundRepeat = "no-repeat";
           } 

        await loadPhotos();
        await loadPrivateMedia();

        console.log("Private media loading finished.");

    } catch (error) {
        console.error("Unexpected login error:", error);
        errorMessage.textContent = "Something went wrong. Please try again ❤️";
    }
   });
async function loadPhotos() {

    const photos = document.querySelectorAll("[data-photo]");

    for (const photo of photos) {

        const fileName = photo.getAttribute("data-photo");

        const { data, error } = await supabaseClient.storage
            .from("birthday-private")
            .createSignedUrl(fileName, 3600);

        if (error) {

            console.error("Photo loading failed:", fileName, error.message);

            continue;
        }

        photo.src = data.signedUrl;

    }

}

async function loadPrivateMedia() {
    const musicSource = document.querySelector("#bgMusic source");

    if (musicSource) {

        const musicFile = musicSource.getAttribute("data-audio");

        const { data, error } = await supabaseClient.storage
            .from("birthday-private")
            .createSignedUrl(musicFile, 3600);

        if (!error) {

            musicSource.src = data.signedUrl;

            document.getElementById("bgMusic").load();

        } else {

            console.error("Music loading failed:", error.message);

        }

    }


    const videoSource = document.querySelector("#birthdayVideo source");

    if (videoSource) {

        const videoFile = videoSource.getAttribute("data-video");

        const { data, error } = await supabaseClient.storage
            .from("birthday-private")
            .createSignedUrl(videoFile, 3600);

        if (!error) {

            videoSource.src = data.signedUrl;

            document.getElementById("birthdayVideo").load();

        } else {

            console.error("Video loading failed:", error.message);

        }

    }

}


const startBtn = document.getElementById("startBtn");
const hero = document.getElementById("hero");
const story = document.getElementById("story");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

startBtn.addEventListener("click", async () => {
  hero.style.backgroundImage = "none";
  document.body.style.backgroundImage = "none";
  story.classList.remove("hidden");
  musicBtn.classList.remove("hidden");
  story.scrollIntoView({ behavior: "smooth" });
  
  try {
    await bgMusic.play();
    musicBtn.textContent = "🎵 Pause Music";
  } catch (error) {
    musicBtn.textContent = "🎵 Play Music";
  }
});

musicBtn.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicBtn.textContent = "🎵 Pause Music";
    } catch (error) {
      musicBtn.textContent = "🎵 Music unavailable";
    }
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🎵 Play Music";
  }
});



const startReasons = document.getElementById("startReasons");
const heartsGrid = document.getElementById("heartsGrid");
const reasonMessage = document.getElementById("reasonMessage");
const reasonsFinal = document.getElementById("reasonsFinal");

const loveReasons = [
  "Your smile is my favorite sight, and it makes even my worst days beautiful. ❤️",
  "I love the way you care for me, even in the smallest things. 🥺",
  "Your hugs are my favorite place in the whole world. I wish I could be in your arms right now. 🤗",
  "I love how you understand my feelings, even when I struggle to explain them. 💕",
  "Your laugh is one of my favorite sounds, and I wish I could hear it every day. 🥰",
  "I love how you make me feel safe, special, and loved. ❤️",
  "The way you support me and believe in my dreams means everything to me. 🌷",
  "I love all our silly jokes, crazy moments, and little adventures together. 😂",
  "Even with all the distance between us, your love makes me feel like you're right beside me. 🫶",
  "Because you're Kalai, my favorite person, my happiness, and the one my heart will always choose. 💍"
];

let openedHearts = new Set();

startReasons.addEventListener("click", () => {
  heartsGrid.classList.add("show");
  startReasons.style.display = "none";
  reasonMessage.innerHTML =
    "<p>Tap a little heart and let it tell you why you're loved. 💗</p>";
});

document.querySelectorAll(".love-heart").forEach((heart) => {
  heart.addEventListener("click", () => {
    const index = Number(heart.dataset.index);

    reasonMessage.innerHTML =
      `<p>${loveReasons[index]}</p>`;

    heart.classList.add("opened");
    openedHearts.add(index);

    if (openedHearts.size === 10) {
      reasonsFinal.classList.add("show");
    }
  });
});

function showLoveLetter() {
  const section = document.getElementById("loveLetterSection");

  section.style.display = "block";
  section.classList.add("show-letter");

  section.scrollIntoView({
    behavior: "smooth"
  });
}

const loveLetterParagraphs = [
  "My love,",

  "Happy Birthday to the person who has made my world brighter in so many beautiful ways ❤️",

  "If someone asked me what the most beautiful thing that ever happened to me was, I would simply say, meeting you. If I could go back to the beginning and choose again, I would still choose you. I would still want to meet you, know you, laugh with you, fight with you, create beautiful memories with you, and fall in love with you all over again. You are one of the most beautiful things that has ever happened in my life.",

  "Sometimes, I wish I could skip all these miles between us and just run into your arms. I miss your presence, your smile, your hugs, and even those little moments when we do absolutely nothing but enjoy being together. Long distance is not easy, but you know what? Distance may keep us apart physically, but it can never separate two hearts that truly belong to each other. Even when you are far away, you are always close to my heart. 🥺❤️",

  "Thank you, Kalai, for loving me, understanding me, and being part of my life. Thank you for every moment, every smile, every hug, every tear, and every little moment that has made our love story so special. I wish I could be beside you today, hold your hands, look into your eyes, and tell you how much you mean to me. I miss you more than words can ever explain.",

  "On your birthday, I wish you endless happiness, success, peace, good health, and everything your beautiful heart dreams of. I hope all your dreams come true, and I promise to always be there cheering for you, loving you, and believing in you.",

  "Whatever the future brings, I hope we keep choosing each other, keep growing together, and keep turning our little moments into our favorite memories. One day, I hope there will be no more goodbyes, no more counting days to meet, and no more distance between our hugs. Just us, together, living the life we've always dreamed of. ❤️",

  "Today is your special day, but having you in my life is the greatest gift I could ever ask for.",

  "I love you so much, Kalai. Happy Birthday, my love. ❤️🎂"
];

function showLoveLetter() {
  const section = document.getElementById("loveLetterSection");

  section.classList.add("show-letter");

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function openEnvelope() {
  const envelope = document.getElementById("envelope");
  const container = document.getElementById("envelopeContainer");
  const letter = document.getElementById("letterContent");

  envelope.classList.add("open");

  document.getElementById("envelopeBtn").style.display = "none";

  document.querySelector(".envelope-hint").textContent =
    "Opening a little piece of my heart... ❤️";

  setTimeout(() => {
    container.classList.add("opened");
    letter.classList.add("visible");

    typeLoveLetter();

    letter.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }, 1500);
}

async function typeLoveLetter() {
  const letterText = document.getElementById("letterText");

  letterText.innerHTML = "";

  for (const paragraph of loveLetterParagraphs) {
    const p = document.createElement("p");

    letterText.appendChild(p);

    for (const character of paragraph) {
      p.textContent += character;

      await new Promise(resolve =>
        setTimeout(resolve, 22)
      );
    }
  }
}



const wishBtn = document.getElementById("wishBtn");
const wishMessage = document.getElementById("wishMessage");
const birthdaySection = document.getElementById("birthdayWish");

wishBtn.addEventListener("click", () => {

  // Prevent repeated clicks
  wishBtn.disabled = true;

  // Start birthday celebration
  birthdaySection.classList.add("celebrating");

  wishBtn.innerHTML = "Your Wish Is Coming True 💖";

  // Create floating hearts
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.innerHTML = ["❤️", "💗", "💕", "✨"][Math.floor(Math.random() * 4)];

    heart.style.left = Math.random() * 90 + 5 + "%";
    heart.style.animationDelay = Math.random() * 2 + "s";
    heart.style.fontSize = 15 + Math.random() * 25 + "px";

    birthdaySection.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }

  // Reveal the birthday wish
  setTimeout(() => {
    wishMessage.classList.add("show");

    wishMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    wishBtn.innerHTML = "I Love You Too ❤️";

  }, 1500);

  });



//document.getElementById("wishBtn").addEventListener("click", () => {
  //document.getElementById("wishMessage").textContent =
    //"May all your wishes come true, my love. And may I be beside you for many more birthdays. ❤️";
  //burstHearts(24);
//});

document.getElementById("videoBtn").addEventListener("click", () => {
  const videoWrap = document.getElementById("videoWrap");
  videoWrap.classList.remove("hidden");
  videoWrap.scrollIntoView({ behavior: "smooth", block: "center" });
  document.getElementById("birthdayVideo").play().catch(() => {});
});

function burstHearts(count = 12) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = ["♥", "♡", "💗", "💕"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random() * 22) + "px";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";
    document.getElementById("hearts").appendChild(heart);
    setTimeout(() => heart.remove(), 9000);
  }
}
setInterval(() => burstHearts(2), 1400);

const unlockBtn = document.getElementById("unlockBtn");
const secretPassword = document.getElementById("secretPassword");
const passwordScreen = document.getElementById("passwordScreen");
const passwordError = document.getElementById("passwordError");

// Change this to your special password
const mySecretPassword = "ILoveYouKalai";

function unlockWebsite() {
  if (secretPassword.value === mySecretPassword) {
    passwordScreen.style.display = "none";
    passwordError.style.display = "none";
    document.getElementById("hero").style.display = "flex";
  } else {
    passwordError.style.display = "block";
    secretPassword.value = "";
  }
}

unlockBtn.addEventListener("click", unlockWebsite);

secretPassword.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});

