$('button').on('click', function () {
    const grp = Object.entries($('ul'))?.slice(0, -2);
    const tabBody = Object.entries($('.tab-body'))?.slice(0, -2);

    let indexA = -1;
    const indexB = $(this).attr("data-tab-btn");

    //looking for which tab is clicked as grp contains list button grps
    //if the clicked button is from grp 2 means interaction is happening in 2nd tab  

    for (const [key, value] of grp) {
        if ($(value).has($(this)).length) {
            indexA = key;
            break;
        }
    }

    if (indexA < 0) return;

    const tabs = Object.entries($(tabBody[indexA][1]).children())?.slice(0, -2);
    const buttons = Object.entries($(grp[indexA][1]).children().children())?.slice(0, -2);

    //this could be possible in one loop but this look cleaner that's why put two loop keep logic seperated

    // toggle button class
    for (const [key, value] of buttons) {
        if ($(value).hasClass('active') || $(value).attr('data-tab-btn') === indexB) {
            $(value).toggleClass('active')
        }
    }

    // toggle tab body class
    for (const [key, value] of tabs) {
        if ($(value).hasClass('active') || $(value).attr('data-tab-content') === indexB) {
            $(value).toggleClass('active')
        }
    }

});

//----------------another apporach but you have to put number of tabs manually to compare match value-------------------------------

// $("button").on('click', function (event) {
//     const buttons = Object.entries($("button"));
//     const tabs = $("div[data-tab-content]");
//     let match = -1;

//     buttons.forEach(([key, value]) => {
//         if (value === this) {
//             match = key;
//         }
//     });

//     if(match === -1) return;

//     if (match < 3) {
//         buttons.slice(0, 3).forEach(([key, value]) => {
//             if (value === this) {
//                 $(tabs[key]).toggleClass('active');
//                 $(value).toggleClass('active')
//             } else if ($(value).hasClass('active')) {
//                 $(value).toggleClass('active');
//                 $(tabs[key]).toggleClass('active');
//             }
//         });
//     } else {
//         buttons.slice(3).forEach(([key, value]) => {
//             if (value === this) {
//                 $(tabs[key]).toggleClass('active');
//                 $(value).toggleClass('active')
//             } else if ($(value).hasClass('active')) {
//                 $(tabs[key]).toggleClass('active');
//                 $(value).toggleClass('active');
//             }
//         });
//     }

// });