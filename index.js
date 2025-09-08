$(document).ready(function () {

  $('.html-container').on('click', 'button', function (event) {
    alert("data-id = " + $(this).attr("data-id"));
  });

  setTimeout(() => {
    $(".html-container").html(
      `<button class="btn btn-primary" id="button" data-id="1">Show an alert on the click with my data-id</button>
       <button class="btn btn-primary" id="button" data-id="2">Show an alert on the click with my data-id</button>`
    );
  }, 5000);
});
