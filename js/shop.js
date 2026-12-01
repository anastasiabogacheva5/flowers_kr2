let items = [
    { vendor_code: "F001", name: "Нежность", text: "Розовые пионы и эустома", price: 3200, image: "./img/bouquet1.jpg" },
    { vendor_code: "F002", name: "Алая роза", text: "Одиннадцать красных роз", price: 2900, image: "./img/bouquet2.jpg" },
    { vendor_code: "F003", name: "Весна", text: "Тюльпаны разных цветов", price: 1800, image: "./img/bouquet3.jpg" },
    { vendor_code: "F004", name: "Облако", text: "Белые хризантемы и гипсофила", price: 2100, image: "./img/bouquet4.jpg" },
    { vendor_code: "F005", name: "Солнышко", text: "Подсолнухи и жёлтые розы", price: 2500, image: "./img/bouquet5.jpg" },
    { vendor_code: "F006", name: "Лаванда", text: "Лаванда с эвкалиптом", price: 1600, image: "./img/bouquet6.jpg" },
    { vendor_code: "F007", name: "Классика", text: "Белые лилии", price: 2700, image: "./img/bouquet7.jpg" },
    { vendor_code: "F008", name: "Орхидея", text: "Орхидея в горшке", price: 3500, image: "./img/bouquet8.jpg" }
];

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