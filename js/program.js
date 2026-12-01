// ====== ДАННЫЕ ======
let program = {
    title: "Образовательная программа «Экономика», НИУ ВШЭ",
    description: "Бакалаврская программа «Экономика» Факультета экономических наук НИУ ВШЭ. Это первая и одна из крупнейших программ университета: она готовит аналитиков для российских и зарубежных компаний, государственных органов и исследовательских центров.",
    details: "Студенты изучают высшую математику, микро- и макроэкономику, эконометрику, программирование на Python и анализ данных, а со второго курса участвуют в проектной работе. Обучение очное, 4 года, выпускники получают диплом бакалавра по направлению «Экономика» и продолжают учиться в магистратуре или работают в банках, консалтинге и аналитике.",
    url: "https://www.hse.ru/ba/economics/"
};

let people = [
    {
        role: "Студент",
        name: "Богачева Анастасия Геннадьевна",
        email: "agbogacheva@edu.hse.ru",
        photo: "./img/student.jpg",
        links: [
            { text: "Контрольная 1", url: "https://anastasiabogacheva5.github.io/flowers_site/inddex.html" },
            { text: "Контрольная 2", url: "https://anastasiabogacheva5.github.io/flowers_kr2/./index22.html" }
        ]
    },
    {
        role: "Академический руководитель программы",
        name: "Рожкова Ксения Викторовна",
        email: "krozhkova@hse.ru",
        photo: "./img/head.jpg",
        links: [
            { text: "Страница на сайте ВШЭ", url: "https://www.hse.ru/org/persons/160993152" }
        ]
    },
    {
        role: "Менеджер программы",
        name: "Макарова Галина Викторовна",
        email: "gmakarova@hse.ru",
        photo: "./img/manager.jpg",
        links: [
            { text: "Страница на сайте ВШЭ", url: "https://www.hse.ru/org/persons/222819000" }
        ]
    }
];

// ====== ВЫВОД НА СТРАНИЦУ ======
document.getElementById("program-title").innerHTML = program.title;
document.getElementById("program-description").innerHTML = program.description;
document.getElementById("program-details").innerHTML = program.details;
document.getElementById("programUrl").href = program.url;

let html = "";
for (let i = 0; i < people.length; i++) {
    html += '<div>';
    html += '<img src="' + people[i].photo + '" alt="' + people[i].name + '">';
    html += '<h6>' + people[i].role + '</h6>';
    html += '<p>' + people[i].name + '</p>';
    if (people[i].email != "") {
        html += '<p><a href="mailto:' + people[i].email + '">' + people[i].email + '</a></p>';
    }
    for (let j = 0; j < people[i].links.length; j++) {
        html += '<p><a href="' + people[i].links[j].url + '" target="_blank">' + people[i].links[j].text + '</a></p>';
    }
    html += '</div>';
}
document.getElementById("people-list").innerHTML = html;
