//not adding on page load event beacuse jQuery script is linked above without defer attribute

$('button').on('click', function (e) {
    e.stopPropagation();
    const type = $(this).attr('button-for');
    const id = $(this).attr('data-id');

    if (type === 'open') {
        $(`#${id}`).css("display", "flex");
        $('.modal-overlay').css("display", "block");
    }

    if (type === 'close') {
        $(`#${id}`).css("display", "none");
        $('.modal-overlay').css("display", "none");
    }
})

$(document).on('click', function (e) {
    if (!$(e.target).closest(".modal").length) {
        $(".modal").hide();
        $('.modal-overlay').css("display", "none");
    }
})