const track = document.getElementById('track');
 
function fillTrack() {
  const imgs = Array.from(track.querySelectorAll('img'));
  const totalWidth = imgs.reduce((sum, img) => sum + img.offsetWidth + 12, 0);
  
  const needed = Math.ceil((window.innerWidth * 3) / totalWidth);
  for (let i = 0; i < needed; i++) {
    imgs.forEach(img => {
      track.appendChild(img.cloneNode(true));
    });
  }
}
 
window.addEventListener('load', fillTrack);
 

