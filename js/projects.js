
// LOAD PROJECT INFORMATION

const projects = window.PORTFOLIO_PROJECTS;

const grid = document.querySelector('#project-grid');
const filters = document.querySelector('#filters');


// PROTECT SPECIAL CHARACTERS

const esc = s => String(s ?? '').replace(
    /[&<>"']/g,
    c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c])
);


// PROJECT GALLERY

if (grid && filters) {

    let selected = 'All';


    function render() {

        // CATEGORY FILTERS

        filters.replaceChildren();

        const categories = [
            'All',
            ...new Set(projects.map(p => p.category))
        ];

        for (const category of categories) {

            const button = document.createElement('button');

            button.textContent = category;

            button.classList.toggle(
                'active',
                category === selected
            );

            button.setAttribute(
                'aria-pressed',
                category === selected
            );

            button.onclick = () => {
                selected = category;
                render();
            };

            filters.append(button);
        }


        // FILTER PROJECTS

        const filteredProjects = projects.filter(
            p => selected === 'All' ||
                 p.category === selected
        );


        // DISPLAY PROJECT CARDS

        grid.innerHTML = filteredProjects.map(p => `

            <a class="project"
               href="projects/${encodeURIComponent(p.id)}.html">

                <img
                    src="assets/${esc(p.id)}.svg"
                    alt="${esc(p.title)}"
                >

                <div class="project-info">

                    <small>${esc(p.course)}</small>

                    <h3>${esc(p.title)}</h3>

                    <p>${esc(p.description)}</p>

                    <p class="skills">
                        ${p.skills.map(esc).join(' · ')}
                    </p>

                    <span class="read">
                        View case study ↗
                    </span>

                </div>

            </a>

        `).join('');

    }


    // INITIALIZE PROJECT GALLERY

    render();

}
