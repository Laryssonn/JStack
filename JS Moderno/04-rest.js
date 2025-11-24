const user = {
  firstName: 'Larysson',
  lastName: 'Nascimento',
  full_name: 'Larysson Nascimento',
  age: 25,
  instagram: '@laryssonn',
  skills: ['Back-end', 'Front-end', 'Mobile', 'JS Avançado']
};

const {firstName, skills, ...userCopy} = user;
const [back, ...restSkills] = skills;

console.log(restSkills);