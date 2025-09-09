$('button').on('click', function () {

    $('.loader').css('display', 'flex');

    const total_time = 2000;

    //setting the minimum loading time 2 sec if data feteching takes more than 2 sec then loader will be visible using promise all method
    const timer = new Promise((resolve, reject) => {
        setTimeout(resolve, total_time);
    });

    const fetchData = new Promise((resolve, reject) => {
        try {
            const entries = Object.entries($(this).parent().children())?.slice(0, -3) || [];

            const data = {};

            //right now i can see in html data-employee-id is same for all of them
            data.id = $(this).parent().attr('data-employee-id');

            for (const [key, value] of entries) {
                const item = $(value).children();

                data[$(item).attr("class")] = $(item).text();
            }

            resolve(data);
        } catch (err) {
            reject(err);
        }
    })

    Promise.all([timer, fetchData])
        .then((data) => data[1])
        .then(user => {
            $('span[data-user-id]').text(user?.id || 'user');
            $('span[data-username]').text(user?.title || 'user');
            $('span[data-designation]').text(user?.designation || 'user');
            $('span[data-joining-year]').text(user['joining-year'] || 'user');
        })
        .catch((err) => {
            alert('Some unknown error eccured!');
        })
        .finally(() => {
            $('.loader').css('display', 'none');
        })

});