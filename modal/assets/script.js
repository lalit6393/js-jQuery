//not adding on page load event beacuse jQuery script is linked above without defer attribute

$('button').on('click', function () {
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