        $(document).ready(function () {
            $('#viewOrderBtn').hide();
            let total = 0;
            $('#loginBTN').click(function () {
                let user = $('#username').val().trim();
                let pass = $('#password').val().trim();
                if (user && pass) {
                    $('#loginBox').fadeOut();
                    $('#mainContent').fadeIn();
                    $('body').css({
                        'background': 'url("https://images.unsplash.com/photo-1600891964599-f61ba0e24092") no-repeat center center fixed',
                        'background-size': 'cover'
                    });
                } else {
                    alert("please enter username & password!");
                }
            });

            $('#forgotPasswordLink').click(function (e) {
                e.preventDefault();
                let email = prompt("Please enter your registered email to reset your password:");

                if (email) {
                    alert("A password reset link has been sent to: " + email);
                } else {
                    alert("Email is required to reset the password.");
                }
            });

            $(document).on('click', '.orderBTN', function () {
                let itemP = $(this).siblings('p[id]');
                let itemName = itemP.text();
                let itemPrice = parseInt(itemP.data('price'));

                if (!$(this).hasClass('ordered')) {
                    $('#orderList').append(`<div class="order-item" data-price="${itemPrice}" data-name="${itemName}">
            <span>${itemName}</span>
            <button class="remove-btn">REMOVE</button>
        </div>`);
                    if ($('#orderList').children().length > 0) {
                        $('#viewOrderBtn').show();
                    }

                    $(this).addClass('ordered').text('Ordered');
                    total += itemPrice;
                } else {
                    $(`#orderList .order-item[data-name="${itemName}"]`).remove();
                    $(this).removeClass('ordered').text('Order');
                    total -= itemPrice;
                }
                $('#totalprice, #totalprice-order').text(total);
            });
            $('#orderList').on('click', '.remove-btn', function () {
                let name = $(this).parent().attr('data-name');
                let price = parseInt($(this).parent().attr('data-price'));
                total -= price;
                $('#totalprice,#totalprice-order').text(total);
                $('.orderBTN').each(function () {
                    if ($(this).siblings('p[id]').text() === name) {
                        $(this).removeClass('ordered').text('Order');
                    }
                });

                $(this).parent().remove();
            });
            $('#submitorder').click(function () {
                let address = $('#address').val().trim();
                if ($('#orderList').children().length === 0) {
                    alert("Please add some items to your order!");
                    return;
                }
                if (!address) {
                    alert("Please enter your delivery address.");
                    return;
                }

                let orderedItems = [];
                $('#orderList .order-item').each(function () {
                    let name = $(this).data('name');
                    let price = $(this).data('price');
                    orderedItems.push({
                        name,
                        price
                    });
                });

                let orderSummary = orderedItems.map(item => `${item.name} - ₹${item.price}`).join('<br>');
                $('#orderHistory').append(`<div class="history-entry">
    <p><strong>Order:</strong><br>${orderSummary}</p>
    <hr>
</div>`);
                $('#orderSuccessMsg').fadeIn().delay(3000).fadeOut();
                $('#orderList').empty();
                $('.orderBTN').removeClass('ordered').text('Order');
                total = 0;
                $('#totalprice,#totalprice-order').text(total);
                $('#address').val('');
                $('#viewOrderBtn').hide();
            });
            $('#viewOrderBtn').click(function () {
                $('#orderList').toggle();

                if ($('#orderList').is(':visible')) {
                    $(this).text('Hide Order');
                } else {
                    $(this).text('View Order');
                }
            });

            $('#searchBar').on('keyup', function () {
                let query = $(this).val().toLowerCase();
                $('.food-item').each(function () {
                    let itemName = $(this).find('p[id]').text().toLowerCase();
                    if (itemName.includes(query)) {
                        $(this).show();
                    } else {
                        $(this).hide();
                    }
                });
            });

        });