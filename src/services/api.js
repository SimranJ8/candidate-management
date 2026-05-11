const BASE_URL = 'https://dummyjson.com';

const SKILLS_POOL = [
  'React', 'JavaScript', 'TypeScript', 'Node.js', 'Python',
  'Java', 'C++', 'MongoDB', 'SQL', 'Git',
  'Docker', 'AWS', 'CSS', 'HTML', 'Redux',
  'Next.js', 'Express', 'GraphQL', 'REST API', 'Figma',
  'Tailwind CSS', 'Firebase', 'PostgreSQL', 'Vue.js', 'Angular',
];

const STATUSES = ['Selected', 'Shortlisted', 'Under Review', 'Rejected'];

function getRandomSkills() {
  const count = Math.floor(Math.random() * 4) + 2;
  const shuffled = [...SKILLS_POOL].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function getRandomStatus() {
  return STATUSES[Math.floor(Math.random() * STATUSES.length)];
}

function transformUser(user) {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    phone: user.phone,
    age: user.age,
    image: user.image,
    university: user.university || 'Not Specified',
    company: user.company?.name || '',
    department: user.company?.department || '',
    address: user.address
      ? `${user.address.city}, ${user.address.state}`
      : 'N/A',
    skills: getRandomSkills(),
    status: getRandomStatus(),
    bloodGroup: user.bloodGroup || '',
    birthDate: user.birthDate || '',
    gender: user.gender || '',
  };
}

export async function getApplicants(page = 1, limit = 12) {
  const skip = (page - 1) * limit;
  const res = await fetch(
    `${BASE_URL}/users?limit=${limit}&skip=${skip}`
  );
  if (!res.ok) throw new Error('Failed to fetch applicants');
  const data = await res.json();
  return {
    applicants: data.users.map(transformUser),
    total: data.total,
    page,
    limit,
    totalPages: Math.ceil(data.total / limit),
  };
}

export async function getApplicantById(id) {
  const res = await fetch(`${BASE_URL}/users/${id}`);
  if (!res.ok) throw new Error('Failed to fetch applicant details');
  const data = await res.json();
  return transformUser(data);
}

export async function searchApplicants(query) {
  const res = await fetch(`${BASE_URL}/users/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Search failed');
  const data = await res.json();
  return {
    applicants: data.users.map(transformUser),
    total: data.total,
  };
}

export async function addApplicant(applicantData) {
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: applicantData.firstName,
      lastName: applicantData.lastName,
      email: applicantData.email,
      phone: applicantData.phone,
      university: applicantData.college,
    }),
  });
  if (!res.ok) throw new Error('Failed to add applicant');
  const data = await res.json();
  return {
    ...transformUser({
      ...data,
      university: applicantData.college,
    }),
    skills: applicantData.skills || getRandomSkills(),
    status: applicantData.status || 'Under Review',
  };
}
