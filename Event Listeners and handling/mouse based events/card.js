let name_input = document.getElementById("name");
let job_input = document.getElementById("job");
let email_input = document.getElementById("email");
let img_url_input= document.getElementById("imgUrl");
let submit_btn = document.getElementById("submit"); 
let card_container = document.getElementById("cards-container");

submit_btn.addEventListener("click" , (e)=>
{
    e.preventDefault();
     const user_info = {
            name : name_input.value.trim(),
            url : img_url_input.value.trim(),
            email : email_input.value.trim(),
            job :job_input.value.trim()
        };
        for(const [key , val] of Object.entries(user_info))
        {
            if(val === "")
            {
                console.log(`add a valid value of the ${key}`);
                return;
            }
        }

        const img = document.createElement("img");
        const name_heading = document.createElement("h3");
        const para_container = document.createElement("p");
        const single_card = document.createElement("div");
        // inserting the data
        para_container.innerHTML = `${user_info.job} <br> ${user_info.email}`
        img.src=user_info.url;
        name_heading.textContent=user_info.name;
        // setting the class

        para_container.setAttribute("class" , "card p")
        img.setAttribute("class" , "card img");
        name_heading.setAttribute("class" , "card h3")
        single_card.setAttribute("class" , "card");

        single_card.appendChild(img);
        single_card.appendChild(name_heading);
        single_card.appendChild(para_container);
        card_container.appendChild(single_card);

});


