function answerNo() {
  document.getElementById("response").innerHTML = 
    '<img src="img/sadhello.png" style="width:150px;"><br>Why u dont love me 😭';
}

function answerYes() {
  document.getElementById("response").innerHTML = 
    '<img src="img/ilyhello.png" style="width:150px;"><br>Aww I love you too! 💖';
  setTimeout(() => {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "flex";
    playMusic();
  }, 2500);
}

function playMusic() {
  document.getElementById("bgMusic").play();
}

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

