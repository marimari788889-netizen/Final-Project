class Slider {
 constructor(slidesSelector, prevBtnSelector, nextBtnSelector) {
 this.slides = document.querySelectorAll(slidesSelector);
 this.prevBtn = document.querySelector(prevBtnSelector);
 this.nextBtn = document.querySelector(nextBtnSelector);
 this.currentSlide = 0;

 this.showSlide(this.currentSlide); 
 this.addEventListeners();
}

showSlide(index) {
 this.slides.forEach(slide => slide.classList.remove('active'));
 this.slides[index].classList.add('active');
}

nextSlide() {
this.currentSlide = (this.currentSlide + 1) % this.slides.length;
this.showSlide(this.currentSlide);
}

prevSlide() {
this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
this.showSlide(this.currentSlide);
}

addEventListeners() {
if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());
if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
  }
}

class BurgerMenu {
 constructor(burgerSelector, menuSelector) {
 this.burger = document.querySelector(burgerSelector);
 this.menu = document.querySelector(menuSelector);
 this.init();
}

init() {
  this.burger.addEventListener('click', () => {
  this.menu.classList.toggle('show');
  const expanded = this.burger.getAttribute('aria-expanded') === 'true';
  this.burger.setAttribute('aria-expanded', !expanded);
   });
  }
}

class StoryFilter {
 constructor(inputSelector, selectSelector, gridSelector) {
  this.input = document.querySelector(inputSelector);
  this.select = document.querySelector(selectSelector);
  this.grid = document.querySelector(gridSelector);
  this.stories = Array.from(this.grid.children);
  this.addEventListeners();
}

filterStories() {
const searchText = this.input.value.toLowerCase();
const category = this.select.value;

this.stories.forEach(card => {
 const title = card.querySelector('h3').textContent.toLowerCase();
 const content = card.querySelector('p').textContent.toLowerCase();
 const cardCategory = card.getAttribute('data-category') || 'all';

 const matchesText = title.includes(searchText) || content.includes(searchText);
 const matchesCategory = category === 'all' || category === cardCategory;

 card.style.display = matchesText && matchesCategory ? 'block' : 'none';
 });
}

addEventListeners() {
this.input.addEventListener('input', () => this.filterStories());
this.select.addEventListener('change', () => this.filterStories());
}
}

document.addEventListener('DOMContentLoaded', () => {
 new Slider('.slide', '.prev', '.next');
 new BurgerMenu('.burger', 'nav ul');
 new StoryFilter('#searchInput', '#categorySelect', '#storiesGrid');
});