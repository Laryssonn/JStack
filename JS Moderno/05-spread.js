const user = {
  firstName: 'Larysson',
  lastName: 'Nascimento',
  age: 25,
  instagram: '@laryssonn',
  skills: ['Back-end', 'Front-end', 'Mobile', 'JS Avançado'],
  active: false,
};

const updatedUser = {
  ...user,
  skills: ['Matematica', ...user.skills, 'Marketing'],
  lastName: 'Da Silva Nascimento'
};

console.log({user});
console.log({updatedUser});

