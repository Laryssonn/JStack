const user = {
  firstName: 'Larysson',
  lastName: 'Nascimento',
  full_name: 'Larysson Nascimento',
  age: 25,
  instagram: '@laryssonn',
  skills: ['Back-end', 'Front-end', 'Mobile', 'JS Avançado']
};

const {firstName, age, skills, full_name: fullName} = user;
const [back, front] = skills;

console.log(back, front, fullName);