
let students = [];
let sortType = "";

let search = document.getElementById("search");
let table = document.getElementById("table");

fetch("https://gist.githubusercontent.com/harsh3195/b441881e0020817b84e34d27ba448418/raw/c4fde6f42310987a54ae1bc3d9b8bfbafac15617/demo-json-data.json")
.then(response => response.json())
.then(data => {
    students = data;
    showStudents(students);
});

function showStudents(data) {

    let html = `
    <div class="table-box">
    <table>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Passing</th>
            <th>Email</th>
        </tr>
    `;

    data.forEach(student => {
        html += `
        <tr>
            <td>${student.id}</td>
            <td>
                <img src="${student.img_src}">
                ${student.first_name} ${student.last_name}
            </td>
            <td>${student.gender}</td>
            <td>${student.class}</td>
            <td>${student.marks}</td>
            <td>${student.passing ? "Passing" : "Failed"}</td>
            <td>${student.email}</td>
        </tr>
        `;
    });

    html += `
    </table>
    </div>
    `;

    table.innerHTML = html;
}

function searchStudents() {

    let value = search.value.toLowerCase();

    let result = students.filter(student =>
        student.first_name.toLowerCase().includes(value) ||
        student.last_name.toLowerCase().includes(value) ||
        student.email.toLowerCase().includes(value)
    );

    sortStudents(result);
}

function sortStudents(data) {

    let result = [...data];

    if (sortType === "az") {
        result.sort((a, b) =>
            (a.first_name + " " + a.last_name).localeCompare(
                b.first_name + " " + b.last_name
            )
        );
    }

    else if (sortType === "za") {
        result.sort((a, b) =>
            (b.first_name + " " + b.last_name).localeCompare(
                a.first_name + " " + a.last_name
            )
        );
    }

    else if (sortType === "marks") {
        result.sort((a, b) => a.marks - b.marks);
    }

    else if (sortType === "passing") {
        result = result.filter(student => student.passing === true);
    }

    else if (sortType === "class") {
        result.sort((a, b) => a.class - b.class);
    }

    else if (sortType === "gender") {

        let female = result.filter(student =>
            student.gender.toLowerCase() === "female"
        );

        let male = result.filter(student =>
            student.gender.toLowerCase() === "male"
        );

        table.innerHTML = `
            <h3 class="gender-heading">Female Students</h3>
            ${makeTable(female)}

            <h3 class="gender-heading">Male Students</h3>
            ${makeTable(male)}
        `;

        return;
    }

    showStudents(result);
}

function makeTable(data) {

    let html = `
    <div class="table-box">
    <table>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Passing</th>
            <th>Email</th>
        </tr>
    `;

    data.forEach(student => {
        html += `
        <tr>
            <td>${student.id}</td>
            <td>
                <img src="${student.img_src}">
                ${student.first_name} ${student.last_name}
            </td>
            <td>${student.gender}</td>
            <td>${student.class}</td>
            <td>${student.marks}</td>
            <td>${student.passing ? "Passing" : "Failed"}</td>
            <td>${student.email}</td>
        </tr>
        `;
    });

    html += `
    </table>
    </div>
    `;

    return html;
}

document.getElementById("az").addEventListener("click", () => {
    sortType = "az";
    searchStudents();
});

document.getElementById("za").addEventListener("click", () => {
    sortType = "za";
    searchStudents();
});

document.getElementById("marks").addEventListener("click", () => {
    sortType = "marks";
    searchStudents();
});

document.getElementById("passing").addEventListener("click", () => {
    sortType = "passing";
    searchStudents();
});

document.getElementById("class").addEventListener("click", () => {
    sortType = "class";
    searchStudents();
});

document.getElementById("gender").addEventListener("click", () => {
    sortType = "gender";
    searchStudents();
});

search.addEventListener("input", searchStudents);

document.getElementById("searchBtn").addEventListener("click", searchStudents);
