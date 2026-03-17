let username_input =  document.getElementById("username-input");
let search_btn = document.getElementById("search-btn");


let data_promise_1 ;




function renderCard(data) {
    const container = document.getElementById('card-container');
    container.innerHTML = ''; // Clear previous results

    // 1. Create Main Card
    const card = document.createElement('div');
    card.className = 'github-card';

    // --- Header ---
    const header = document.createElement('div');
    header.className = 'card-header';
    
    const img = document.createElement('img');
    img.className = 'card-avatar';
    img.src = data.profile.image; // Using your field name: 'image'
    img.alt = 'Profile';
    header.appendChild(img);

    // --- Body ---
    const body = document.createElement('div');
    body.className = 'card-body';

    // Name & Bio
    const nameEl = document.createElement('h2');
    nameEl.className = 'card-name';
    nameEl.textContent = data.profile.name;

    const userEl = document.createElement('div');
    userEl.className = 'card-username';
    userEl.textContent = `@${data.profile.username}`; // Using your field name: 'username'

    const bioEl = document.createElement('p');
    bioEl.className = 'card-bio';
    bioEl.textContent = data.profile.bio || "No bio available";

    // Stats
    const statsDiv = document.createElement('div');
    statsDiv.className = 'card-stats';

    // Helper for stats
    const createStat = (val, label) => {
        const box = document.createElement('div');
        box.className = 'stat-box';
        const v = document.createElement('span'); v.className = 'stat-val'; v.textContent = val;
        const l = document.createElement('span'); l.className = 'stat-label'; l.textContent = label;
        box.append(v, l);
        return box;
    };

    // Using your nested stats object
    statsDiv.append(
        createStat(data.profile.stats.followers, 'Followers'),
        createStat(data.profile.stats.following, 'Following'),
        createStat(data.profile.stats.repos, 'Repos')
    );

    // Repositories
    const repoDiv = document.createElement('div');
    repoDiv.className = 'repo-list';
    
    const repoTitle = document.createElement('div');
    repoTitle.className = 'repo-header';
    repoTitle.textContent = 'Latest Repositories';
    repoDiv.appendChild(repoTitle);

    // Using your 'repos' array with 'label' and 'url'
    if(data.repos && data.repos.length > 0) {
        data.repos.forEach(repo => {
            const a = document.createElement('a');
            a.className = 'repo-tag';
            a.href = repo.url;    // Using your field name: 'url'
            a.target = '_blank';
            a.textContent = repo.label; // Using your field name: 'label'
            repoDiv.appendChild(a);
        });
    } else {
        const msg = document.createElement('span');
        msg.style.fontSize = '0.8rem'; msg.style.color = '#888';
        msg.textContent = "No public repositories.";
        repoDiv.appendChild(msg);
    }

    // Assemble
    body.append(nameEl, userEl, bioEl, statsDiv, repoDiv);
    card.append(header, body);
    container.appendChild(card);
}


function filterfunction(raw_repo_data)
{
    return raw_repo_data.map((repo) =>
    {
        return {
            label : repo.name,
            url : repo.html_url,
        };
    });
}





search_btn.addEventListener("click" , ()=> 
{
    
    fetch(`https://api.github.com/users/${username_input.value}`).then((response) =>
    {
        console.log(response);
        if(!response.ok)
        {
            if(response.status === 404)
            {
                console.log("check user name Wrong speeling ");
            }
            if(response.status === 403)
            {
                console.log("you exceede the limit");
            }
            return;
        }
        return response.json();
    }).then((user_processed_data) => {
        data_promise_1 = {
            profile :
            {
                name : user_processed_data.name,
                bio :user_processed_data.bio,
                image : user_processed_data.avatar_url,
                username : user_processed_data.login,
                stats : {
                    followers : user_processed_data.followers,
                    following : user_processed_data.following,
                    repos : user_processed_data.public_repos,

                }
            },
            repos : [],
        };
        console.log(data_promise_1.profile.name);
    }).then(() =>
    { 
        fetch(`https://api.github.com/users/${username_input.value}/repos?sort=created&per_page=5`).then((response1) =>
        {
            if(!response1.ok)
            {
                if(response1.status === 404)
                {
                    console.log("user not found check the spelling");
                }
                if(data_promise_1.status === 403)
                {
                    console.log("you exceeded the fetching limit");
        
                }
                return;
            }
            return response1.json();
        }).then((repo_data)=> {

            console.log(repo_data);
            console.log(typeof(repo_data));


            data_promise_1.repos = filterfunction(repo_data);
            console.log(data_promise_1.repos);
            renderCard(data_promise_1);
        }).catch((response1) =>
        {
            alert("check the console for the error ")
        });
    }).catch((response) => {
        alert("check the console for the  error");
    });
});