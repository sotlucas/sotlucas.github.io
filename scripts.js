$(document).ready(function() {
	$('#home .title').css('color', "hsla(" + Math.floor(Math.random() * (360)) + ", 75%, 58%, 1)");
  $('#home .title').click(function () {
    $(this).css('color', "hsla(" + Math.floor(Math.random() * (360)) + ", 75%, 58%, 1)");
  });
  $('.menu-icon').click(toggleActive);
  $('nav > *').click(toggleActive);
});

function toggleActive() {
  $('nav').toggleClass('active');
  $('.menu-icon').find('i').toggleClass('fa-bars fa-times');
}
