const profileData = {
  projectTitle: 'SmartSpend: Personal Budget Tracker System',
  name: 'Jan Francis C. Signar',
  courseYear: 'Bachelor in Science of Information Technology, First Year',
  age: '19',
  address: 'Post 12, Tabon, Bislig City',
  motto: 'Learn with Purpose',
  biography:
    'My name is Jan Francis C. Signar, and I am 19 years old. I am a dedicated and hardworking individual who is passionate about learning and personal growth. I enjoy exploring new ideas, developing my skills, and taking on challenges that help me improve. I believe that with determination, discipline, and a positive attitude, I can achieve my goals and build a successful future.',
  careerGoals:
    'My goal is to become a successful Information Technology professional by continuously improving my technical skills and gaining valuable experience in the field. I aspire to develop innovative software and web applications that solve real-world problems while contributing to the growth of the technology industry.',
  education: [
    'Elementary School: Mangagoy Central Elementary School',
    'High School: Tabon Maximino Estrella National High School',
    'Senior High School: Tabon Maximino Estrella National High School',
    'College (Current): De La Salle John Bosco College'
  ],
  skills: [
    {
      title: 'Technical Skills',
      items: ['Web Development', 'Database Management']
    },
    {
      title: 'Programming Languages',
      items: ['JavaScript', 'CSS', 'PHP', 'SQL']
    },
    {
      title: 'Software Applications',
      items: ['VS Code', 'XAMPP', 'GitHub', 'Microsoft Office']
    },
    {
      title: 'Soft Skills',
      items: ['Communication Skills', 'Time Management', 'Teamwork']
    }
  ],
  featuredProject: {
    title: 'SmartSpend: Personal Budget Tracker System',
    description:
      'SmartSpend is a web-based budgeting system designed to help users manage their income and expenses, monitor financial activities, and improve budgeting habits through organized financial tracking.',
    languages: ['CSS', 'JavaScript'],
    status: 'Ongoing Development'
  },
  achievements: [
    'Trainings Attended: NSTP',
    'Seminars and Workshops: School',
    'Certificates Earned: NSTP, Academic Awards'
  ],
  gallery: [
    {
      label: 'Personal Photos',
      image: 'uploads/personal%20photo.jpg',
      alt: 'Personal photo'
    },
    {
      label: 'School Activities',
      image: 'uploads/school%20activities.jpg',
      alt: 'School activities'
    },
    {
      label: 'Organizational Activities',
      image: 'uploads/organizational%20activities.jpg',
      alt: 'Organizational activities'
    },
    {
      label: 'Community Involvement',
      image: 'uploads/community%20involvement.jpg',
      alt: 'Community involvement activity'
    }
  ],
  contact: [
    { label: 'Email', value: 'janfranciscomparativosignar@gmail.com', href: 'mailto:janfranciscomparativosignar@gmail.com' },
    { label: 'Mobile Number', value: '09271879846', href: 'tel:09271879846' },
    { label: 'Facebook', value: 'Jan Francis Comparativo Signar', href: 'https://www.facebook.com' }
  ]
};

const paletteOptions = [
  {
    bg: '#fdf3e4',
    accent: '#c53c3c',
    accentSoft: 'rgba(197,60,60,0.16)'
  },
  {
    bg: '#ecf6ff',
    accent: '#1d5f8c',
    accentSoft: 'rgba(29,95,140,0.16)'
  },
  {
    bg: '#fff6e6',
    accent: '#d29b2c',
    accentSoft: 'rgba(210,155,44,0.18)'
  },
  {
    bg: '#f7efe7',
    accent: '#9d3c3c',
    accentSoft: 'rgba(157,60,60,0.16)'
  }
];

const selectedPalette = paletteOptions[Math.floor(Math.random() * paletteOptions.length)];
document.documentElement.style.setProperty('--bg', selectedPalette.bg);
document.documentElement.style.setProperty('--accent', selectedPalette.accent);
document.documentElement.style.setProperty('--accent-soft', selectedPalette.accentSoft);

function populateText(id, value) {
  const target = document.getElementById(id);
  if (target) {
    target.textContent = value;
  }
}

function renderList(listId, items) {
  const list = document.getElementById(listId);
  if (!list) return;

  list.innerHTML = items
    .map((item) => {
      if (typeof item === 'string') {
        return `<li>${item}</li>`;
      }

      if (item.image) {
        return `
          <li class="gallery-item">
            <span class="gallery-label">${item.label}</span>
            <img class="gallery-image" src="${item.image}" alt="${item.alt || item.label}" />
          </li>
        `;
      }

      return `<li>${item.label}</li>`;
    })
    .join('');
}

function renderSkills(skills) {
  const container = document.getElementById('skillsContainer');
  if (!container) return;

  container.innerHTML = skills
    .map(
      (group) => `
        <div class="skill-group">
          <h3>${group.title}</h3>
          <ul>
            ${group.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      `
    )
    .join('');
}

function renderProject(project) {
  const container = document.getElementById('featuredProject');
  if (!container) return;

  container.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <p><strong>Languages Used:</strong> ${project.languages.join(', ')}</p>
    <p><strong>Status:</strong> ${project.status}</p>
  `;
}

function renderContact(items) {
  const list = document.getElementById('contactList');
  if (!list) return;

  list.innerHTML = items
    .map(
      (item) => `
        <a href="${item.href}" target="_blank" rel="noreferrer">
          <span>${item.label}:</span>
          <strong>${item.value}</strong>
        </a>
      `
    )
    .join('');
}

populateText('name', profileData.name);
populateText('courseYear', profileData.courseYear);
populateText('age', profileData.age);
populateText('address', profileData.address);
populateText('motto', profileData.motto);
populateText('biography', profileData.biography);
populateText('careerGoals', profileData.careerGoals);

renderList('educationList', profileData.education);
renderSkills(profileData.skills);
renderProject(profileData.featuredProject);
renderList('achievementList', profileData.achievements);
renderList('galleryList', profileData.gallery);
renderContact(profileData.contact);
