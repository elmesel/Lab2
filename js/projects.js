//I do not have so many projects so I got inspiration from AI to generate some example project information
const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'My personal portfolio built with HTML, CSS, and JavaScript',
    category: 'Web Development',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    proficiency: 2,
    yearsExperience: 4,
    image: 'images/football-quiz.jpeg',
    link: 'https://example.com',
  },
  {
    id: 2,
    title: 'Todo App',
    description: 'A simple todo application',
    category: 'Web Development',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    proficiency: 2,
    yearsExperience: 3,
    image: 'images/geo-quiz.jpeg',
    link: 'https://example.com',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'A real-time weather application using OpenWeather API',
    category: 'Web Development',
    technologies: ['JavaScript', 'API', 'CSS'],
    proficiency: 1,
    yearsExperience: 5,
    image: 'images/map.jpeg',
    link: 'https://example.com',
  },
  {
    id: 4,
    title: 'E-Commerce Storefront',
    description: 'A fully responsive online store with a shopping cart and checkout flow',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    proficiency: 4,
    yearsExperience: 10,
    image: 'images/map.jpeg',
    link: 'https://example.com',
  },
  {
    id: 5,
    title: 'Recipe Finder App',
    description: 'Search and filter delicious recipes with ingredient breakdowns',
    category: 'School Project',
    technologies: ['Vue.js', 'Tailwind CSS', 'API'],
    proficiency: 8,
    yearsExperience: 4,
    image: 'images/geo-quiz.jpeg',
    link: 'https://example.com',
  },
  {
    id: 6,
    title: 'Expense Tracker CLI',
    description: 'A command-line tool to track monthly budgeting and spending habits',
    category: 'Software Engineering',
    technologies: ['Python', 'Click', 'SQLite'],
    proficiency: 7,
    yearsExperience: 3,
    image: 'images/football-quiz.jpeg',
    link: 'https://example.com',
  },
];

// Get the project gallery div tag
const projectGalleryDiv = document.getElementById('project-gallery');
//console.log(projectGalleryDiv);

// Get the section tags and page switch buttons
const projectsSection = document.getElementById('projects-section');
const projectGallerySection = document.getElementById('project-gallery-section');
const pageSwitchButtons = document.querySelectorAll('.page-switch-btn');

//console.log(pageSwitchButtons);

// Go through both buttons and add event listener
pageSwitchButtons.forEach((button) => {
  button.addEventListener('click', () => {
    // Switches class to hide or show
    projectsSection.classList.toggle('is-hidden');
    projectGallerySection.classList.toggle('is-hidden');
  });
});

function showProjects(projectArray) {
  // We need to clear the page of recent cards
  projectGalleryDiv.replaceChildren();

  // Grab the filter container tag where we want to display the project counter
  const filterSortContainer = document.getElementById('filter-sort-container');

  // Since this function will run every time a filter is clicked, we check if have a project counter element already
  let projectCounter = document.getElementById('project-counter');

  // If not we create one, in other words the initial run
  if (!projectCounter) {
    projectCounter = document.createElement('p');
    projectCounter.id = 'project-counter';
    filterSortContainer.append(projectCounter);
  }

  // We change the text with the updated amounts
  projectCounter.innerHTML = `Showing <span class="project-number"> ${projectArray.length} </span> out of <span class="project-number"> ${projects.length}</span> projects`;

  // Go through each project in the project array and create a card of it
  projectArray.forEach((project) => {
    // Create the container div tag for the card
    const projectCardDiv = document.createElement('div');
    projectCardDiv.classList.add('project-card');

    // Create the image tag
    const imageTag = document.createElement('img');

    //imageTag.src = project.image;
    //Using setAttribute
    imageTag.setAttribute('src', project.image);

    //imageTag.alt = project.title;
    // Using setAttribute
    imageTag.setAttribute('alt', project.title);

    // Create the title h3 tag
    const h3Element = document.createElement('h3');
    h3Element.innerText = project.title;

    // Create the category tag
    const categoryTag = document.createElement('p');
    categoryTag.innerText = project.category;
    categoryTag.classList.add('category');

    // Create the proficiency tag
    const proficiencyTag = document.createElement('p');
    proficiencyTag.classList.add('meta-info');
    proficiencyTag.innerText = project.proficiency + '/10' + ' proficiency';

    // Create the yearsExperience tag
    const yearsExperienceTag = document.createElement('p');
    yearsExperienceTag.classList.add('meta-info');

    yearsExperienceTag.innerText = project.yearsExperience + ' years of experience';

    // Create the description paragraph tag
    const descriptionParagraph = document.createElement('p');
    descriptionParagraph.innerText = project.description;
    descriptionParagraph.classList.add('description');

    // Create the link tag
    const linkTag = document.createElement('a');
    linkTag.href = project.link;
    linkTag.setAttribute('target', '_blank');
    linkTag.setAttribute('rel', 'noopener noreferrer');
    linkTag.innerText = 'Go see my project here';

    const imageAreaDiv = document.createElement('div');
    imageAreaDiv.classList.add('image-area');

    const textAreaDiv = document.createElement('div');
    textAreaDiv.classList.add('text-area');

    // Append the image tag to the image area tag
    imageAreaDiv.append(imageTag);

    // Append the title, category, description and link tag to the text area tag
    textAreaDiv.append(h3Element);
    textAreaDiv.append(categoryTag);
    textAreaDiv.append(proficiencyTag);
    textAreaDiv.append(yearsExperienceTag);
    textAreaDiv.append(descriptionParagraph);
    textAreaDiv.append(linkTag);

    // Append the tags on the main div
    projectCardDiv.append(imageAreaDiv);
    projectCardDiv.append(textAreaDiv);

    // Append the project-card div to the div for the gallery
    projectGalleryDiv.append(projectCardDiv);
  });
}

// Initially call the showProjects function with the complete projects array
showProjects(projects);

//projectArray.length
//const projectCounter = document.createElement('p');
//projectCounter.innerText = `Showing ${projectArray.length}`;
//projectGalleryDiv.append(projectCounter);

let currentCategory = 'All';
let currentSort = 'title';

// Grab sortDropdown and all filter buttons
const sortDropdown = document.getElementById('sort-projects');
const filterButtons = document.querySelectorAll('.filter-btn');

function updateProjectGallery() {
  let filteredProjects = [];
  for (let i = 0; i < projects.length; i++) {
    if (currentCategory === 'All' || projects[i].category === currentCategory) {
      filteredProjects.push(projects[i]);
    }
  }

  // Sort on dropdown
  if (currentSort === 'title') {
    filteredProjects.sort((a, b) => a.title.localeCompare(b.title));
  } else if (currentSort === 'proficiency') {
    filteredProjects.sort((a, b) => b.proficiency - a.proficiency);
  } else if (currentSort === 'yearsExperience') {
    filteredProjects.sort((a, b) => b.yearsExperience - a.yearsExperience);
  }

  //console.log(filteredProjects);

  showProjects(filteredProjects);
}

// Add event listener to dropdown
sortDropdown.addEventListener('change', (event) => {
  //console.log(event);
  currentSort = event.target.value;
  updateProjectGallery();
});

// Add event listener to all filter buttons
filterButtons.forEach((filterButton) => {
  filterButton.addEventListener('click', (event) => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    filterButton.classList.add('active');

    currentCategory = event.target.getAttribute('data-category');
    updateProjectGallery();
  });
});

// Initial run
updateProjectGallery();
