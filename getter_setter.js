// class user {
//     constructor(email , password){
//         this.email = email;
//         this.password= password;
//     }
//     get password(){
//         return this.password.toUpperCase();
//     }
// }

// const new_user = new user("Gaurav@10" , "abc");
// console.log(new_user.email);

//there can be situations when we don't want to return the actual values of the key that are being stored inside the object or before returning them they need to get some processing done on them in such case we use getter and setter function 
// getter and setter are present by default in each class and their defualt nature is enabled in them

// class user
// {
//     constructor(name , email , password)
//     {
//         this.name = name;
//         this.email = email;
//         this.password=password;
//     }
//      get password()
//      {
//         return `the password of the user is ${this._password.toUpperCase()}`;
//      }
//      set password(value)
//      {
//         this._password=value.toUpperCase();
//      }
// }

// const new_user_1 = new user("gaurav" , "gaurav@10" ,"abcc");
// console.log(new_user_1.password);

// the getter and setter are acting as the internal guard of the data they are helping us to mask the data so that the sensitive information don't get exposed
 
 class apiManager {
     #internalkey;
     constructor(provided_key)
     {
        this.key = provided_key;
     }
     set key(value)
     {
        if(!value.includes("-gk") || value.length < 10)
        {
            throw new Error ("invalid api key attempted");
        }
        this.#internalkey=value;
     }
     get key ()
     {
         //instead of returning full key we will return a masked key
         // here we created a mask of stars and only the last 4 characters of the key are vissible 
         const hidden_part = "*".repeat(this.#internalkey.length-4);
         const vissible_part = this.#internalkey.slice(-4);
         return `${hidden_part}${vissible_part}`;
     }
}
 try
 {
     const new_api_key = new apiManager("-gk14355643436%%%33");
    console.log(new_api_key.key);
 }
 catch(error)
 {
    console.log("key is not obtianed" , error);
 }