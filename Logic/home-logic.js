const workingProjects = gamesDatabase.filter(game => game.status === "In Development");

let activeIndex = 0;

const stackElement = document.getElementById('poster-stack');
const workingInfoElement = document.getElementById('working-info-content');
const titleElement = document.getElementById('game-title');
const genreElement = document.getElementById('game-genre');
const descriptionElement = document.getElementById('game-description');

if (workingProjects.length === 0) {
    if (workingInfoElement) {
        workingInfoElement.innerHTML = '<p>No projects are currently in development.</p>';
    }
} else {
    RenderStack();
    UpdateWorkingInfo(0);
}
function RenderStack() {
    stackElement.innerHTML = '';
    const total = workingProjects.length;
    const nextIndex = (activeIndex + 1) % total;

    workingProjects.forEach((project, index) => {
        const img = document.createElement('img');
        img.src = project.vertical_capsule;
        img.alt = project.title;
        img.classList.add('stack-card');

        if (index === activeIndex) {
            img.classList.add('active');
        } else if (total > 1 && index === nextIndex) {
            img.classList.add('next');
            img.title = `Klik untuk melihat ${project.title}`;
            img.addEventListener('click', () => {SwitchCard(index);});
        } else {
            img.classList.add('hidden');
        }
        stackElement.appendChild(img);
    });
}

function updateWorkingInfo(idx) {
    const currentProject = workingProjects[activeIndex];
    titleElement.textContent = currentProject.title;
    genreElement.textContent = currentProject.genre;
    descriptionElement.textContent = currentProject.description;
}

function SwitchCard(idx) {
    activeIndex = idx;
    RenderStack();
    workingInfoElement.classList.add('fade-out');
    setTimeout(() => {
        updateWorkingInfo();
        workingInfoElement.classList.remove('fade-out');
    }, 200);
}
