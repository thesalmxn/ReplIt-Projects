const videoPlayer = document.getElementById('video-player');
const videoFile = document.getElementById('video-file');
const uploadBtn = document.getElementById('upload-video-btn');
const playPauseBtn = document.getElementById('play-pause-btn');
const backwardBtn = document.getElementById('backward-btn');
const forwardBtn = document.getElementById('forward-btn');

let isPlaying = false;

function handleVideoUpload() {
  const file = videoFile.files[0];
  const fileUrl = URL.createObjectURL(file);
  videoPlayer.src = fileUrl;
  videoPlayer.load();
  playPauseBtn.textContent = '▶';
  isPlaying = false;
}

uploadBtn.addEventListener('click', handleVideoUpload);

playPauseBtn.addEventListener('click', () => {
  if (isPlaying) {
    videoPlayer.pause();
    playPauseBtn.textContent = '▶';
    isPlaying = false;
  } else {
    videoPlayer.play();
    playPauseBtn.textContent = '⏸';
    isPlaying = true;
  }
});

backwardBtn.addEventListener('click', () => {
  videoPlayer.currentTime -= 5;
});

forwardBtn.addEventListener('click', () => {
  videoPlayer.currentTime += 5;
});
