let name_input = document.getElementById("username");
let email_input = document.getElementById("email");
let password_input = document.getElementById("password");
let password_2 = document.getElementById("c-password");
let submit_btn = document.getElementById("submit-btn");




function seterrorfor(field , message)
{
    let parent = field.parentElement;
    let small_text = parent.querySelector("small");
    parent.setAttribute("class" , "form-control error input");
    small_text.innerText=message;
    small_text.setAttribute("class" , "form-control error small");
}

function setsucessfor(field)
{
    let parent =  field.parentElement;
    parent.setAttribute("class" ,"form-control success input");
}

submit_btn.addEventListener("click" , (e)=>{
    e.preventDefault();
    let user_name = name_input.value.trim();
    let user_email = email_input.value.trim();
    let user_password = password_input.value.trim();
    let user_password_c = password_2.value.trim();
    const usernameRegex = /^[a-zA-Z0-9_-]{3,16}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let name_test = usernameRegex.test(user_name);
    let email_test = emailRegex.test(user_email);
    let password_test = passwordRegex.test(user_password);

    if(user_name === '')
    {
        seterrorfor(name_input, "user name cannnot be empty");
    }
    else if(name_test === false)
    {
        seterrorfor(name_input, "user name should match the conditions");
    }
    else
    {
        setsucessfor(name_input);
    }

    // email

    if(user_email === '')
    {
        seterrorfor(email_input, "email cannot be empty");
    }
    else if(email_test == false)
    {
        seterrorfor(email_input , "enter a valid email");
    }
    else
    {
        setsucessfor(email_input);
    }

    // password 
    if(user_password === '')
    {
        seterrorfor(password_input , "password cannot be empty");
    }
    else if(password_test === false)
    {
        seterrorfor(password_input , "password should match the conditions");
    }
    else{
        setsucessfor(password_input);
    }

    if(user_password !== user_password_c)
    {
        seterrorfor(password_2 , "both the passwords should be the name");
    }
    else{
        setsucessfor(password_2);
    }
});


// Helper