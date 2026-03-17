let countdown_display = document.getElementById("countdown-display");
let velocity = document.getElementById("velocity");
let altitude= document.getElementById("altitude");
let start_btn = document.getElementById("start-btn");
let abort_btn = document.getElementById("abort-btn");
let mission_log= document.getElementById("mission-log");
let time_status = document.getElementById("T-status");
let start_btn_clicked = false;
let abort_btn_clicked = false;


// Helper
function getRocketStatus(timeSeconds) {
    const stages = [
        { fuel: 400000, dry: 30000, thrust: 8000000, burnRate: 2500 }, 
        { fuel: 100000, dry: 10000, thrust: 1500000, burnRate: 400 },  
        { fuel: 40000,  dry: 5000,  thrust: 500000,  burnRate: 80 }    
    ];

    const G = 6.67430e-11;
    const M_EARTH = 5.972e24;
    const R_EARTH = 6371000;
    
    let velocity = 0;
    let altitude = 0;
    let currentStageIdx = 0;
    let currentStageFuel = stages[0].fuel;
    
    const dt = 0.1; 

    for (let t = 0; t < timeSeconds; t += dt) {
        
        const r = R_EARTH + altitude;
        const gravity = (G * M_EARTH) / (r * r);

        let thrust = 0;
        let activeStage = stages[currentStageIdx];
        
        if (activeStage && currentStageFuel > 0) {
            thrust = activeStage.thrust;
            currentStageFuel -= activeStage.burnRate * dt;
        } else if (activeStage && currentStageFuel <= 0) {
            currentStageIdx++;
            if (currentStageIdx < stages.length) {
                currentStageFuel = stages[currentStageIdx].fuel;
            }
        }

        let currentMass = 0;
        let deadWeight = 0; 
        for(let i = currentStageIdx + 1; i < stages.length; i++) {
            deadWeight += (stages[i].fuel + stages[i].dry);
        }

        if (currentStageIdx < stages.length) {
            currentMass = (currentStageFuel + stages[currentStageIdx].dry) + deadWeight;
        } else {
            currentMass = 1000; 
            thrust = 0;
        }

        let dragForce = 0;
        if (altitude < 100000) { 
            const airDensity = 1.225 * Math.exp(-altitude / 8500);
            dragForce = 0.5 * airDensity * (velocity**2) * 0.4 * 10 * Math.sign(velocity);
        }

        const netForce = thrust - (currentMass * gravity) - dragForce;
        const acceleration = netForce / currentMass;

        velocity += acceleration * dt;
        altitude += velocity * dt;
        
        if (altitude < 0) { velocity = 0; altitude = 0; break; }
    }

    return {
        velocity: parseFloat(velocity.toFixed(2)), 
        altitude: parseFloat(altitude.toFixed(2))  
    };
}

document.addEventListener("keydown" ,(e)=>{
    let key_pressed = e.key;
    console.dir(e.key);
    if(key_pressed === " ")
    {
        start_btn.click();
    }
    else if(key_pressed ===  "Escape")
    {
        abort_btn.click();
    }
});
start_btn.addEventListener("click" ,()=>{
    if(start_btn_clicked === true && abort_btn_clicked === true)
    {
        return;
    }
    start_btn_clicked=true;

    let checks_before_lauch = ["launch inititated...", "System-check : OK","coolant-check : OK" , "All Electronics : OK" ,"Good Luck Mate !"  ]
    let ind=0;
    let timer_before_launch = setInterval(()=> {
        let count = parseInt(countdown_display.innerText);
        if(abort_btn_clicked === true)
        {
            clearInterval(timer_before_launch);
        }
        if(0 < count)
        {
            count = count-1;
            countdown_display.innerText=count;
            if(count % 2 == 0)
            {
                let curr_message = checks_before_lauch[ind];
                let curr_log = document.createElement("li");
                curr_log.innerText = curr_message;
                ind=ind+1;
                curr_log.classList.add("h3");
                mission_log.appendChild(curr_log);
                curr_message="";
            }
        }
        else
        {
            clearInterval(timer_before_launch);
        }
    } ,1000);


    let timer_for_changing_text = setTimeout(() => {
        time_status.innerText="T-plus";

        if(abort_btn_clicked === true)
        {
            clearTimeout(timer_for_changing_text);
        }
        let mission_lift_log = document.createElement("li");
        mission_lift_log.setAttribute("class" , "h3");
        mission_lift_log.innerText="Lift Sucessful"
        mission_log.appendChild(mission_lift_log);
        countdown_display.classList.toggle("label-secondary");


        let time_after_launch =0;
        let log_container = document.createElement("div");
        log_container.classList.add("log-container");
        mission_log.appendChild(log_container);



        let timer_for_after_launch = setInterval(()=>{
            time_after_launch=time_after_launch+1;

            if(abort_btn_clicked === true)
            {
                clearInterval(timer_for_after_launch);
            }
            countdown_display.innerText=time_after_launch;
            let t_time= getRocketStatus(time_after_launch);
            velocity.textContent=t_time.velocity;
            altitude.textContent=t_time.altitude;
            if(time_after_launch === 160)
            {
                let curr_log = document.createElement("li");
                curr_log.textContent = "Stage 1 Separation / Stage 2 Ignition";
                curr_log.classList.add("h3");
                log_container.appendChild(curr_log);
            }
            if(time_after_launch === 410)
            {
                let curr_log = document.createElement("li");
                curr_log.textContent = "Stage 2 Separation / Stage 3 Ignition";
                curr_log.classList.add("h3");
                log_container.appendChild(curr_log);
            }
            if(time_after_launch === 910 )
            {
                let curr_log = document.createElement("li");
                curr_log.textContent = "Final Burnout (Coast Phase Begins)";
                curr_log.classList.add("h3");
                log_container.appendChild(curr_log);
            }

            if(time_after_launch === 5000)
            {
                let curr_log = document.createElement("li");
                curr_log.textContent = "rocket left the earth Atmospher";
                curr_log.classList.add("h3");
                log_container.appendChild(curr_log);  
                return;
            }
        } , 250);
    }, 10000);
});



abort_btn.addEventListener("click" , ()=>{
    if(start_btn_clicked === false)
    {
        alert("mission not started yet");
        return ;
    }
    else
    {
        let curr_log = document.createElement("li");
        curr_log.textContent = "MISSION ABORTED";
        curr_log.classList.add("h3");
        mission_log.appendChild(curr_log);  
        abort_btn_clicked=true;
        return;
    }

});




