function biscuitcreator (name , company , qty , category ){
    this.name = name;
    this.company=company;
    this.qty = qty;
    this.category=category;
}

let biscuit_1= new biscuitcreator("oreo", "cadbury" , 5 , "choclate biscuit");
console.log(biscuit_1.name);


// prototype

// here we needed a common method to all the objects so we created a method in all the objects using the prototype 
function createPencil(name , brand , color ,price)
    {
        this.name = name;
        this.color= color;
        this.brand=brand;
        this.price = price;
    }
    createPencil.prototype.write = function(text)
    {
        let new_heading = document.createElement("h1");
        new_heading.textContent  = text;
        new_heading.style.color = this.color;
        document.body.appendChild(new_heading);
    }
    let new_pencil = new createPencil("Extra long" , "doms","black", 10);
    new_pencil.write("hey bhai kese ho");


//  class 

 class CreatePencil{
            constructor()
            {
                this.name = name;
                this.color= color;
                this.category = category;
                this.price=price;
            }

            write(text)
            {
                let new_heading = document.createElement("h1");
                new_heading.textContent = text;
                new_heading.style.color=this.color;
                document.body.appendChild(new_heading);
            }
            erase()
            {
                let all_headings = document.querrySelector("h1");
                all_headings.forEach((elem) =>{
                    if(elem.style.color  == this.color)
                    {
                        remove();
                    }
                });
            }

        }


// extends and super
 class user{
                constructor(name  , age , place , email)
                {
                    this.name = name;
                    this.age=age;
                    this.place = place;
                    this.email = email;
                    this.role  ="user";
                }
                write()
                {

                }
                get_role()
                {

                }
            }

            // here admin will have all the same fields of the user but there will be new some new fields which can be added up with the help of the super
            class admin extends user{
                consturctor (name , age, place , email , role)
                {
                    // before super we cannot use the this keyword
                    super(name , age , place , email);
                    this.role = role;
                }
            }