fetch("./data/shop.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (items) {
        let html = "";
        for (let i = 0; i < items.length; i++) {
            html += '<li>';
            html += '<img src="' + items[i].image + '" alt="' + items[i].name + '">';
            html += '<h6>' + items[i].name + '</h6>';
            html += '<p>' + items[i].text + '</p>';
            html += '<p>Цена: ' + items[i].price + ' ₽</p>';
            html += '<input type="hidden" name="vendor_code" value="' + items[i].vendor_code + '">';
            html += '<label>Количество: <input type="number" name="amount" value="0" min="0" max="20"></label>';
            html += '</li>';
        }
        document.getElementById("node_for_insert").innerHTML = html;
    });