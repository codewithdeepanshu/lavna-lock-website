const data = {
  LH400: {
    title: 'LAVNA Smart Digital Door<br>lock for Hotel | Resort | PG<br>LH400',
    price: 'Rs. 4,790.00',
    oldPrice: 'Rs. 11,990.00',
    desc: 'LH400 Smart lock with compact body, RFID access and strong security for hotels, resorts and PG rooms.'
  },
  LH500: {
    title: 'LAVNA Smart Digital Door<br>lock for Hotel | Resort | PG<br>LH500',
    price: 'Rs. 5,190.00',
    oldPrice: 'Rs. 12,990.00',
    desc: 'LH500 Smart lock for frequent use with reliable protection and power backup, ideal for wooden doors.'
  },
  LH700: {
    title: 'LAVNA Premium Digital Door<br>lock for Hotel | Resort | PG<br>LH700',
    price: 'Rs. 6,490.00',
    oldPrice: 'Rs. 15,990.00',
    desc: 'LH700 premium lock with modern finish, smooth handle experience and multiple access options.'
  }
};

const title = document.getElementById('productTitle');
const price = document.getElementById('price');
const oldPrice = document.getElementById('oldPrice');
const desc = document.getElementById('desc');

for (const btn of document.querySelectorAll('.option')) {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.option').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const item = data[btn.dataset.product];
    title.style.opacity = 0;
    setTimeout(() => {
      title.innerHTML = item.title;
      price.textContent = item.price;
      oldPrice.textContent = item.oldPrice;
      desc.textContent = item.desc;
      title.style.opacity = 1;
    }, 180);
  });
}

document.querySelector('.menu-btn').addEventListener('click', () => {
  document.querySelector('.nav-menu').classList.toggle('open');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => document.querySelector('.nav-menu').classList.remove('open'));
});

const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  revealElements.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 90) el.classList.add('show');
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

const shopBtn = document.querySelector('.shop-btn');
shopBtn.addEventListener('click', () => {
  shopBtn.textContent = 'Added ✓';
  shopBtn.classList.add('clicked');
  setTimeout(() => {
    shopBtn.textContent = 'Add to Cart';
    shopBtn.classList.remove('clicked');
  }, 1400);
});
