
const audio = document.createElement('audio');
audio.src = 'sound.mp3';
audio.loop = true;
audio.volume = 0.4;

document.body.addEventListener('click', () => {
  audio.play().catch(err => console.log("Autoplay blocked until click"));
}, { once: true });

const track = document.querySelector('.track');
const wheels = document.querySelectorAll('.wheel img');


document.getElementById('slow').addEventListener('click', () => setSpeed(20));
document.getElementById('normal').addEventListener('click', () => setSpeed(13));
document.getElementById('fast').addEventListener('click', () => setSpeed(7));

function setSpeed(speed) {
  track.style.animation = `carMove linear ${speed}s infinite`;
  wheels.forEach(w => {
    const wheelSpeed = Math.max(speed / 20, 0.4);
    w.style.animation = `wheelRotation linear ${wheelSpeed}s infinite`;
  });
}
