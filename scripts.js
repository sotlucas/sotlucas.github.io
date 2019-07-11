$(document).ready(function() {
	changeColor($('#home .title'));
  $('#home .title').click(function () {
  	changeColor($('#home .title'));
	});
  $('.menu-icon').click(toggleActive);
  $('nav > *').click(toggleActive);
});

$(window).scroll(function () {
	// Desktop
	var menu = document.querySelector('.menu a');
	var home = document.querySelector('#home');
	var x = window.matchMedia("(max-width: 700px)");
	console.log(!(x.matches));
	if (doCollide(menu, home))
		$('.menu a').css('color', '#151515');
	else if (!(x.matches))
		$('.menu a').css('color', '#FFF');
	// Mobile
	var menuIcon = document.querySelector('.menu-icon');
	if (doCollide(menuIcon, home))
		$('.menu-icon').css('color', '#151515');
	else
		$('.menu-icon').css('color', '#FFF');
})

function toggleActive() {
  $('nav').toggleClass('active');
  $('.menu-icon').find('i').toggleClass('fa-bars fa-times');
}

function doCollide(dragMe, rect){
  var object_1 = dragMe.getBoundingClientRect();
  var object_2 = rect.getBoundingClientRect();

  if (object_1.left < object_2.left + object_2.width  && object_1.left + object_1.width  > object_2.left &&
		object_1.top < object_2.top + object_2.height && object_1.top + object_1.height > object_2.top) {
    return true;
  }
  else{
    return false;
  }
}

function changeColor(selector) {
	selector.css('color', "hsla(" + Math.floor(Math.random() * (360)) + ", 75%, 58%, 1)");
}
