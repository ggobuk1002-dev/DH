const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

const setHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// 진주 모델은 전시 루트에 둔 파일을 우선 사용하고, 기존 자료 폴더 경로를 예비 경로로 사용합니다.
const jinjuModel = document.querySelector('#jinju-model');
if (jinjuModel) {
  let usedFallback = false;
  jinjuModel.addEventListener('error', () => {
    if (!usedFallback) {
      usedFallback = true;
      jinjuModel.src = encodeURI(jinjuModel.dataset.srcFolder);
    }
  });
  jinjuModel.src = encodeURI(jinjuModel.dataset.srcRoot);
}

const speciesText = {
  pterosaur: '하늘을 날던 생물이 땅에 남긴 흔적',
  dinosaur: '당시 육상 생물의 이동 기록',
  bird: '백악기 조류의 존재를 보여 주는 흔적'
};
document.querySelectorAll('.species button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.species button').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    button.querySelector('small').textContent = speciesText[button.dataset.species];
  });
});
