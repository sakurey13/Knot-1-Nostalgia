const poemText = `I turn into the myself that I have always been but I have always been myself, I wonder if the myself I had been could see the me the way I have turned myself now, if that could happen then the worries of the past can never became the reality of right now because I had already seen it! Just like I saw the greener grass and the bluer river and the skies that never turned grey and the coffee that never grew cold, I could already sing my favourite song and my favourite song is the one I already know, I would know that the sun will shine brighter now than it did then but did I know, truly? Did I know that I could not see as clearly? That I knew no one but myself and the bubble I was me myself in, tell me, could she see that all I knew then is no more than what I know now, that the bluest rivers of the world held lesser fish than then? That the grass was never greener but sprayed with dye and made to look brighter, glitterier, shinier, that the sun was never that red and it was all just a flashlight we were under? Did she know? Could she see? Was it simpler then, to live under fantasy, to live like I knew nothing, to live and to not live, to not know what could be, was it true then, that the things I see are not the products of what I could see then, is it all that it was, an imagination? A delusion? A frequent combustion of the senses? Do you see? Did I see? Will I see?`;

const container = document.getElementById("poem-container");
const overlay = document.getElementById("start-overlay");
const music = document.getElementById("bg-music");
const video = document.getElementById("bg-video");

const words = poemText.split(" ");
const delayPerWord = 300;  // ms between words
const startDelay = 3000;   // delay before starting text after click
const holdDuration = 15000; // 15 seconds of full poem before fade-out

overlay.addEventListener("click", () => {
  overlay.style.opacity = "0";
  setTimeout(() => (overlay.style.display = "none"), 600);

  // Keep video muted, start playback
  video.play();

  // Start music (fade in a bit)
  music.volume = 0;
  music.play();
  fadeInMusic(music, 0.7, 3000); // fade to 70% volume over 3s

  // Start poem words
  showWords();
});

function showWords() {
  setTimeout(() => {
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = word;
      container.appendChild(span);

      setTimeout(() => {
        span.style.opacity = 1;
      }, i * delayPerWord);
    });

    // Calculate when the last word appears
    const totalDisplayTime = words.length * delayPerWord + holdDuration;

    // Start fade-out sequence after all words have appeared and held for 7s
    setTimeout(startFadeOut, totalDisplayTime);
  }, startDelay);
}

function startFadeOut() {
  const spans = Array.from(document.querySelectorAll(".word"));
  const fadeInterval = 100; // time between each word fade out

  spans.reverse().forEach((span, i) => {
    setTimeout(() => {
      span.style.opacity = 0;
    }, i * fadeInterval);
  });

  // Fade out music alongside the words
  fadeOutMusic(music, 4000); // 20s smooth fade out
}

function fadeInMusic(audio, targetVolume, duration) {
  const step = 50;
  const increment = (targetVolume / (duration / step));
  const fadeIn = setInterval(() => {
    if (audio.volume < targetVolume) {
      audio.volume = Math.min(audio.volume + increment, targetVolume);
    } else {
      clearInterval(fadeIn);
    }
  }, step);
}

function fadeOutMusic(audio, duration) {
  const step = 50;
  const decrement = audio.volume / (duration / step);
  const fadeOut = setInterval(() => {
    if (audio.volume > 0) {
      audio.volume = Math.max(audio.volume - decrement, 0);
    } else {
      audio.pause();
      clearInterval(fadeOut);
    }
  }, step);
}
