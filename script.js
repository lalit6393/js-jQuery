$('button').on('click', function (e) {
    const btnId = $(this).attr('data-tab-btn');
    const tab_head_body = $(this).parent().parent().parent().parent().children();
    const buttons = Object.entries($(tab_head_body[0]).children().children().children())?.slice(0, -2);
    const contents = Object.entries($(tab_head_body[1]).children())?.slice(0, -2);

    for (const [key, value] of buttons) {
        if ($(value).hasClass('active')) {
            $(value).toggleClass('active')
        }
    }
    for (const [key, value] of contents) {
        if ($(value).hasClass('active') || $(value).attr('data-tab-content') === btnId) {
            $(value).toggleClass('active')
        }
    }
    $(this).toggleClass('active');
});


// other way without using parent and child relation


// $('button').on('click', function () {
//     const grp = Object.entries($('ul'))?.slice(0, -2);
//     const tabBody = Object.entries($('.tab-body'))?.slice(0, -2);

//     let indexA = -1;
//     const indexB = $(this).attr("data-tab-btn");

//     //looking for which tab is clicked as grp contains list button grps
//     //if the clicked button is from grp 2 means interaction is happening in 2nd tab  

//     for (const [key, value] of grp) {
//         if ($(value).has($(this)).length) {
//             indexA = key;
//             break;
//         }
//     }

//     if (indexA < 0) return;

//     const tabs = Object.entries($(tabBody[indexA][1]).children())?.slice(0, -2);
//     const buttons = Object.entries($(grp[indexA][1]).children().children())?.slice(0, -2);

//     //this could be possible in one loop but this look cleaner that's why put two loop keep logic seperated

//     // toggle button class
//     for (const [key, value] of buttons) {
//         if ($(value).hasClass('active') || $(value).attr('data-tab-btn') === indexB) {
//             $(value).toggleClass('active')
//         }
//     }

//     // toggle tab body class
//     for (const [key, value] of tabs) {
//         if ($(value).hasClass('active') || $(value).attr('data-tab-content') === indexB) {
//             $(value).toggleClass('active')
//         }
//     }

// });