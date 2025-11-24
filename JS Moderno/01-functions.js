function minhaFunction(){
 
  //function tem seu prorpio this
  //ArrowFuntion herda o this do escopo onde foi criada
  const minhaArrowFuntion = () => {
    this.name = 'Larysson Nascimento';
  };
  this.lastName = 'Silva';
  minhaArrowFuntion();
}

//console.log(new minhaFunction());
//console.log(this);

function soma(firstArgs, ...args){
  //console.log(args);
  //console.log(firstArgs);
  //console.log(Object.values(arguments));
}

soma(1, 2, 3, 4, 5, 6, 7, 'Larysson');

const getUser = () => ({
    id: '123',
    name: 'Larysson',
    lastName: 'Nascimento'
});

console.log(getUser());