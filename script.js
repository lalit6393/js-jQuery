$("button").on('click', function (event) {
    const buttons = Object.entries($("button"));
    const tabs = $("div[data-tab-content]");
    let match = 0;

    buttons.forEach(([key, value]) => {
        if (value === this) {
            match = key;
        }
    });

    if (match < 3) {
        buttons.slice(0, 3).forEach(([key, value]) => {
            if (value === this) {
                $(tabs[key]).toggleClass('active');
                $(value).toggleClass('active')
            } else if ($(value).attr('class') === 'active') {
                $(value).toggleClass('active');
                $(tabs[key]).toggleClass('active');
            }
        });
    } else {
        buttons.slice(3).forEach(([key, value]) => {
            if (value === this) {
                $(tabs[key]).toggleClass('active');
                $(value).toggleClass('active')
            } else if ($(value).attr('class') === 'active') {
                $(tabs[key]).toggleClass('active');
                $(value).toggleClass('active');
            }
        });
    }

});