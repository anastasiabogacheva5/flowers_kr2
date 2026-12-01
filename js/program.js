fetch("./data/program.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        let program = data.program;
        let people = data.people;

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
    });