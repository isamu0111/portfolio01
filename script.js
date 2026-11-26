const headerContainer = document.querySelector('.header-container');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelectorAll('.nav a');

/*メニューを開く・閉じる*/
hamburger.addEventListener('click', () => {
	const isOpen = headerContainer.classList.toggle('is-open');
	hamburger.setAttribute('aria-expanded', isOpen);
	hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
});

/*メニュー内のリンクを押したら閉じる*/
navLinks.forEach((link) => {
	link.addEventListener('click', () => {
		headerContainer.classList.remove('is-open');
		hamburger.setAttribute('aria-expanded', false);
		hamburger.setAttribute('aria-label', 'メニューを開く');
	});
});
