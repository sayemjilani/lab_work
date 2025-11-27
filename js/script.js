// Weather Data
const weatherData = [
  { district: 'Dhaka', temperature: 32, condition: 'Sunny', key: 'sunny' },
  { district: 'Sylhet', temperature: 27, condition: 'Rainy', key: 'rainy' },
  { district: 'Khulna', temperature: 30, condition: 'Cloudy', key: 'cloudy' }
];

// populate select
const select = document.getElementById('city');
weatherData.forEach(w=>{
  const o = document.createElement('option');
  o.value = w.district; o.textContent = w.district; select.appendChild(o);
});

// get elements
const showBtn = document.getElementById('showBtn');
const message = document.getElementById('message');
const cityName = document.getElementById('cityName');
const tempEl = document.getElementById('temp');
const condEl = document.getElementById('condition');
const updatedAt = document.getElementById('updatedAt');
const sun = document.getElementById('sun');
const cloudSvg = document.querySelector('.cloud-svg');
const rain = document.getElementById('rain');

function makeRain(count=48){
  rain.innerHTML='';
  for (let i=0;i<count;i++){
    const d = document.createElement('div');
    d.className='drop';
    d.style.left = (Math.random()*100) + '%';
    d.style.top = (-Math.random()*300) + 'px';
    d.style.animationDuration = (0.6 + Math.random()*1.2) + 's';
    rain.appendChild(d);
  }
}
function clearRain(){ rain.innerHTML=''; }

function showSunny(){
  document.body.setAttribute('data-weather','sunny');
  sun.classList.add('sun-burning');
  clearRain();
  cloudSvg.style.opacity='0.35';
}
function showRainy(){
  document.body.setAttribute('data-weather','rainy');
  sun.classList.remove('sun-burning');
  makeRain(56);
  cloudSvg.style.opacity='1';
}
function showCloudy(){
  document.body.setAttribute('data-weather','cloudy');
  sun.classList.remove('sun-burning');
  clearRain();
  // gentle movement for the cloud for realism
  cloudSvg.style.transform='translateY(-6px)';
  setTimeout(()=>cloudSvg.style.transform='',1200);
}

function showWeather(){
  const v = select.value;
  message.textContent='';
  if (!v){ message.textContent='⚠ Please select a district.'; cityName.textContent='No city selected'; tempEl.textContent='-- °C'; condEl.textContent='--'; updatedAt.textContent='Last updated: --'; document.body.removeAttribute('data-weather'); clearRain(); cloudSvg.style.opacity='0'; sun.classList.remove('sun-burning'); return; }
  const found = weatherData.find(x=>x.district===v);
  if (!found){ message.textContent='Selected city not found.'; return; }
  cityName.textContent = found.district; tempEl.textContent = found.temperature + ' °C'; condEl.textContent = found.condition; updatedAt.textContent = 'Last updated: ' + new Date().toLocaleTimeString();
  if (found.key === 'sunny') showSunny();
  else if (found.key === 'rainy') showRainy();
  else if (found.key === 'cloudy') showCloudy();
}

select.addEventListener('change', showWeather);
showBtn.addEventListener('click', showWeather);

// init
makeRain(); clearRain();
