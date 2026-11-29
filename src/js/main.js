let contactHome = document.getElementById("contact_home");
let projectsHome = document.getElementById("projects_home");
let otherHome = document.getElementById("other_home");
let blogHome = document.getElementById("blog_home");
let gamesHome = document.getElementById("games_home");

function RandomPos(element) {
let xPos = (Math.floor(Math.random() * 80) + 10);
let yPos = (Math.floor(Math.random() * 80) + 10);

element.style.position = "absolute";
element.style.left = `${xPos}%`;
element.style.top = `${yPos}%`;
}

RandomPos(contactHome);
RandomPos(projectsHome);
RandomPos(otherHome);
RandomPos(blogHome);
RandomPos(gamesHome);