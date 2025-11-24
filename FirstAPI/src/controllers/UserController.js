let users = require('../mocks/users');
 
module.exports = {
    listUsers(request, response){
     const  {order} = request.query;
     users.sort((a, b)=> {
        if(order === 'desc'){
           return a.id < b.id ? 1 : -1;
        } else {
            return a.id > b.id ? 1 : -1;
        }
     });

        response.send(200,users);
    },

    getUserById(request, response){
        const { id } = request.params;

        const user = users.find((user) => user.id === Number(id));

        if(!user){
           return response.send(404, `<h1>Error User not Found  </h1> <h3>Cannot ${request.method} ${request.url}</h3>`);
        }  
        
        response.send(200, user);
    },

    createUser(request, response){
        let { body } = request;
        
        const lastUserId = users[users.length -1].id;
        const newUser = {
            id: lastUserId + 1,
            name: body.name
        } ;

        users.push(newUser);
        response.send(200, newUser);
    },

    updateUser(request, response){
        let { name } = request.body;
        let { id } = request.params;
        id = Number(id);

        const userUpdate = users.find((user) => user.id === id);

        if(!userUpdate){
           return response.send(404, {Erro: "User not found"})
        }

        users = users.map((user) => {
            if(user.id === id){
                return {
                    ...user,
                    name
                };
            }
            return user;
        });

        response.send(200, {id, name});
    },

    deleteUser(request, response){
        const  { id } = request.params;
        users = users.filter((user) => user.id !== Number(id));

        response.send(200, { deleted : true });
    }
}