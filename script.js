/*==================================================
    MISSION 26
    VERSION 3
    PART 1
==================================================*/

/*==========================
    ELEMENTS
==========================*/

const landing = document.getElementById("landing");
const startBtn = document.getElementById("startBtn");

const intro = document.getElementById("intro");
const introText = document.getElementById("introText");

const game = document.getElementById("game");

const hud = document.getElementById("hud");

const starContainer = document.getElementById("starContainer");

const rewardModal = document.getElementById("rewardModal");
const rewardTitle = document.getElementById("rewardTitle");
const rewardImage = document.getElementById("rewardImage");
const rewardText = document.getElementById("rewardText");

const continueBtn = document.getElementById("continueBtn");

const starCounter = document.getElementById("starCount");

const transmission = document.getElementById("transmission");

const decryptText = document.getElementById("decryptText");

const signalImage = document.getElementById("signalImage");

const signalMessage = document.getElementById("signalMessage");

const closeTransmission = document.getElementById("closeTransmission");

const finalSequence = document.getElementById("finalSequence");

const terminalText = document.getElementById("terminalText");

const continueFinal = document.getElementById("continueFinal");

const letterScreen = document.getElementById("letterScreen");

const letterContent = document.getElementById("letterContent");

const letterPhoto1 = document.getElementById("letterPhoto1");

const letterPhoto2 = document.getElementById("letterPhoto2");

const finishMission = document.getElementById("finishMission");

const warpScreen = document.getElementById("warpScreen");

const warpStars = document.getElementById("warpStars");

const warpFlash = document.getElementById("warpFlash");

/*==========================
    VARIABLES
==========================*/

let currentMission = 1;

let collected = 0;

const TOTAL_STARS = 26;

const rewards = [

{
type:"message",
title:"Mission 01",
text:"Welcome, Commander Mimi. Your mission today is simple... Explore the stars and discover 26 little reminders of how incredible you are. Love,Vash ❤️"
},

{
type:"message",
title:"Mission Memory",
text:"Every great adventure starts with one small step. I'm really glad you're here."
},

{
type:"message",
title:"Mission 03",
text:"Fun Fact:Your smile has an unusually high success rate at making my day better."
},

{
type:"message",
title:"Mission 04",
text:"Today's mission objective: Smile at least once. (I'm hoping this helped.)"
},

{
type:"message",
title:"Mission 05",
text:"If birthdays measured how much people care about you... You'd probably break the system."
},

{
type:"message",
title:"Mission 06",
text:"You deserve every good thing that comes your way. Never forget that."
},

{
type:"sylus",
title:"Encrypted Transmission",
image:"images/sylus.jpeg",
text:"Commander Mimi... Even across galaxies, some people are impossible to ignore. Happy Birthday."
},

{
type:"photo",
title:"Mission 08",
image:"images/photo1.jpeg",
text:"Every photo tells a story. This one will always make me smile."
},

{
type:"message",
title:"Mission 09",
text:"You make ordinary moments feel like memories worth keeping."
},

{
type:"jungwon",
title:"Incoming Broadcast",
image:"images/jungwon.webp",
text:"Incoming Broadcast... Looks like someone wanted to wish you a Happy Birthday too."
},

{
type:"message",
title:"Mission 11",
text:"I hope today reminds you just how appreciated you are."
},

{
type:"message",
title:"Mission 12",
text:"Almost halfway through..."
},

{
type:"message",
title:"Mission 13",
text:"Thank you for being exactly who you are. Please never change."
},

{
type:"message",
title:"Mission 14",
text:"Some people make places feel warmer simply by being there. You're one of those people."
},

{
type:"message",
title:"Mission 15",
text:"This mission isn't really about stars. It's about celebrating you."
},

{
type:"message",
title:"Mission 16",
text:"There are billions of stars. Yet somehow... You still shine brighter."
},

{
type:"message",
title:"Mission 17",
text:"Almost at the next memory. Keep exploring, Commander."
},

{
type:"photo",
title:"Mission Memory",
image:"images/photo2.jpeg",
text:"Another memory I never want to forget."
},

{
type:"message",
title:"Mission 19",
text:"I hope this little adventure has made you smile."
},

{
type:"message",
title:"Mission 20",
text:"You make life brighter in ways you probably don't even realise."
},

{
type:"message",
title:"Mission 21",
text:"Thank you... For every conversation. Every laugh. Every memory."
},

{
type:"message",
title:"Mission 22",
text:"The universe is huge. I'm still glad our paths crossed."
},

{
type:"message",
title:"Mission 23",
text:"Only a few stars remain..."
},

{
type:"message",
title:"Mission 24",
text:"Mission Computer Notice: Emotional readings are increasing... This is expected."
},

{
type:"message",
title:"Mission 25",
text:"One final transmission remains..."
},

{
type:"ending",
title:"Mission Complete",
text:"Final sequence initiated..."
}

];

/*==========================
    START BUTTON
==========================*/

startBtn.addEventListener("click",startMission);

/*==========================
    START
==========================*/

async function startMission(){

    landing.classList.add("hidden");

    intro.classList.remove("hidden");

    await bootSequence();

    intro.classList.add("hidden");

    // Play Warp Drive
    await playWarp();

    hud.classList.remove("hidden");

    game.classList.remove("hidden");

    createStars();

}

/*==========================
    BOOT SEQUENCE
==========================*/

async function bootSequence(){

    const lines=[

        "INITIALIZING...",

        "CONNECTING TO DEEP SPACE NETWORK...",

        "SEARCHING EARTH...",

        "SEARCHING SOUTH AFRICA...",

        "RECIPIENT FOUND...",

        "SIMONE L JOSEPH A.K.A MIMI",

        "AGE UPDATED...",

        "26 YEARS OF AGE",

        "COMMANDER",

        "EVASHAN E PILLAY A.K.A VASH",

        "MISSION READY",

		"Happy Birthday Mimi ❤️"

    ];

    for(const line of lines){

        introText.innerHTML="";

        await typeLine(line);

        await wait(700);

    }

}

/*==========================
    TYPE
==========================*/

function typeLine(text){

    return new Promise(resolve=>{

        let i=0;

        const timer=setInterval(()=>{

            introText.innerHTML+=text[i];

            i++;

            if(i>=text.length){

                clearInterval(timer);

                resolve();

            }

        },35);

    });

}

/*==========================
    WAIT
==========================*/

function wait(ms){

    return new Promise(resolve=>{

        setTimeout(resolve,ms);

    });

}

/*==================================================
    MISSION 26
    VERSION 3
    PART 2
==================================================*/

/*==========================
    CREATE STARS
==========================*/

function createStars(){

    starContainer.innerHTML="";

    for(let i=0;i<TOTAL_STARS;i++){

        const star=document.createElement("div");

        star.className="star";

        let x, y;
let safe = false;

const padding = 60;
const topSafeArea = 180;
const bottomSafeArea = 60;

while (!safe) {

    x = Math.random() * (window.innerWidth - padding * 2) + padding;

    y = Math.random() * (
        window.innerHeight - topSafeArea - bottomSafeArea
    ) + topSafeArea;

    safe = true;

    // Prevent spawning under the HUD (adjust values to match your layout)
    if (x < 380 && y < 180) {
        safe = false;
        continue;
    }

    const existing = document.querySelectorAll(".star");

    existing.forEach(s => {

        const sx = parseFloat(s.style.left);
        const sy = parseFloat(s.style.top);

        const d = Math.hypot(sx - x, sy - y);

        if (d < 90) {
            safe = false;
        }

    });

}

        star.style.left=x+"px";
        star.style.top=y+"px";
		star.dataset.mission = i + 1;
        star.dataset.reward=i;
		star.dataset.locked = i === 0 ? "false" : "true";
        star.addEventListener("click",collectStar);

        starContainer.appendChild(star);
		
		const label = document.createElement("div");

		label.className = "missionLabel";

		label.textContent = String(i + 1).padStart(2, "0");

		star.appendChild(label);
		
		if(i > 0){

			star.classList.add("locked");

		}

    }

}



/*==========================
    PARTICLE EXPLOSION
==========================*/

const particleContainer =
    document.getElementById("particleContainer");

function createExplosion(x,y){

    for(let i=0;i<18;i++){

        const p=document.createElement("div");

        p.className="particle";

        p.style.left=x+"px";
        p.style.top=y+"px";

        particleContainer.appendChild(p);

        const angle=Math.random()*Math.PI*2;

        const distance=40+Math.random()*60;

        const dx=Math.cos(angle)*distance;
        const dy=Math.sin(angle)*distance;

        p.animate(

            [

                {

                    transform:"translate(0,0) scale(1)",

                    opacity:1

                },

                {

                    transform:
                        `translate(${dx}px,${dy}px) scale(0)`,

                    opacity:0

                }

            ],

            {

                duration:650,

                easing:"ease-out"

            }

        );

        setTimeout(()=>{

            p.remove();

        },650);

    }

}

/*==========================
    COLLECT STAR
==========================*/

function collectStar(e){

    const star = e.currentTarget;

    const mission = Number(star.dataset.mission);

    // Only allow the current mission
    if(mission !== currentMission){

        const objective = document.getElementById("currentObjective");

        objective.textContent =
            `Mission ${String(currentMission).padStart(2,"0")} is currently available`;

        objective.style.color = "#ffbf4d";

        setTimeout(()=>{

            objective.textContent = "Find the highlighted mission";

            objective.style.color = "#8be8ff";

        },2500);

        return;

    }

    if(star.classList.contains("collected")) return;

    star.classList.add("collected");

    collected++;

    starCounter.textContent = collected;

    document.getElementById("progressFill").style.width =
        (collected / TOTAL_STARS * 100) + "%";

    animateStar(star);

    star.classList.remove("locked");
    star.classList.add("completed");

    currentMission++;

    const nextStar = document.querySelector(
        `.star[data-mission="${currentMission}"]`
    );

    if(nextStar){

        nextStar.classList.remove("locked");

    }

    setTimeout(()=>{

        openReward(
            rewards[
                Number(star.dataset.reward)
            ]
        );

        if(collected === TOTAL_STARS){

            showEnding();

        }

    },650);

}

function animateStar(star){

    const rect=star.getBoundingClientRect();

    createExplosion(

        rect.left+9,

        rect.top+9

    );

    const hudRect=
        hud.getBoundingClientRect();

    const dx=
        hudRect.left+140-rect.left;

    const dy=
        hudRect.top+40-rect.top;

    star.animate(

        [

            {

                transform:"translate(0,0) scale(1)",

                opacity:1

            },

            {

                transform:
                    `translate(${dx}px,${dy}px) scale(.25)`,

                opacity:0

            }

        ],

        {

            duration:700,

            easing:"ease-in-out",

            fill:"forwards"

        }

    );

    setTimeout(()=>{

        star.remove();

    },700);

}

/*==========================
    WARP Function
==========================*/

async function playWarp(){

    warpScreen.classList.remove("hidden");

    warpStars.innerHTML="";

    for(let i=0;i<250;i++){

        const star=document.createElement("div");

        star.className="warpStar";

        star.style.left=Math.random()*100+"vw";

        star.style.animationDelay=
            Math.random()*.10+"s";

        warpStars.appendChild(star);

    }

    await wait(1600);

    warpFlash.classList.add("flash");

    await wait(450);

    warpScreen.classList.add("hidden");
	
	const messages = [

    "Charging Hyperdrive...",
    "Synchronising Navigation...",
    "Entering Deep Space...",
    "FTL Jump Initiated...",
    "Destination Locked...",
    "Arriving..."
];

}

/*==========================
    REWARD
==========================*/

function openReward(reward){

	rewardTitle.textContent = reward.title;

	rewardImage.style.display = "none";

	rewardText.innerHTML = "";
	
	if(reward.type==="photo"){

    rewardImage.src = reward.image;

    rewardImage.style.display="block";

}

if(reward.type==="sylus"){

    playTransmission(reward);

    return;

}

if(reward.type==="jungwon"){

    rewardTitle.textContent="📡 INCOMING BROADCAST";

}

if(reward.type==="ending"){

    rewardTitle.textContent="MISSION COMPLETE";

}

let i=0;

const typer=setInterval(()=>{

    rewardText.innerHTML+=reward.text[i];

    i++;

    if(i>=reward.text.length){

        clearInterval(typer);

    }

},22);

    if(reward.image){

        rewardImage.src=reward.image;

        rewardImage.style.display="block";

    }

    else{

        rewardImage.style.display="none";

    }

    rewardModal.classList.remove("hidden");

const card=document.querySelector(".modalCard");

card.animate(

    [

        {

            opacity:0,

            transform:"scale(.8)"

        },

        {

            opacity:1,

            transform:"scale(1)"

        }

    ],

    {

        duration:350,

        easing:"ease-out"

    }

);

}

async function playTransmission(reward){

    rewardModal.classList.add("hidden");

    transmission.classList.remove("hidden");

    signalImage.style.display="none";

    signalMessage.innerHTML="";

    const stages=[

        "Establishing Secure Link...",

        "Scanning Deep Space...",

        "Unknown Signal Found",

        "Decrypting 18%",

        "Decrypting 42%",

        "Decrypting 67%",

        "Decrypting 100%"

    ];

    for(const stage of stages){

        decryptText.innerHTML=stage;

        await wait(700);

    }

    signalImage.src=reward.image;

    signalImage.style.display="block";

    signalMessage.innerHTML=reward.text;

}

/*==========================
    CONTINUE
==========================*/

continueBtn.onclick=function(){

    rewardModal.classList.add("hidden");

}

/*==========================
    TEMP ENDING
==========================*/

async function showEnding(){

    hud.classList.add("hidden");

    finalSequence.classList.remove("hidden");

    const lines=[

        "Searching...",
        "",
        "Searching...",
        "",
        "Recipient Located",
        "",
        "Mimi",
        "",
        "Running Emotional Analysis...",
        "",
        "Kindness........100%",
        "Beautiful.......100%",
        "Humour..........100%",
        "Smile...........∞",
        "Laugh..........∞",
        "",
        "Conclusion...",
        "",
        "You are loved",
        "more than words",
        "can explain.",
        "",
        "Happy 26th Birthday.",
        "",
        "Mission Accomplished.",
        "",
        "Commander:",
        "Vash"

    ];

    terminalText.textContent="";

    for(const line of lines){

        terminalText.textContent+=line+"\n";

        await wait(600);

    }

    continueFinal.classList.remove("hidden");

}

/*==================================================
    MISSION 26
    VERSION 3
    PART 3
==================================================*/

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

const backgroundStars = [];
const shootingStars = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

function buildGalaxy(){

    backgroundStars.length = 0;

    for(let i = 0; i < 350; i++){

        backgroundStars.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random(),
            speed: Math.random() * 0.15 + 0.05

        });

    }

}

buildGalaxy();

function spawnShootingStar(){

    shootingStars.push({

        x: Math.random() * canvas.width,
        y: -100,
        length: 120 + Math.random()*60,
        speed: 12 + Math.random()*6

    });

}

setInterval(spawnShootingStar,4000);

function animateGalaxy(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    backgroundStars.forEach(star=>{

        star.alpha += (Math.random()-0.5)*0.03;

        if(star.alpha<0.2) star.alpha=0.2;
        if(star.alpha>1) star.alpha=1;

        star.y += star.speed;

        if(star.y>canvas.height){

            star.y=0;
            star.x=Math.random()*canvas.width;

        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI*2
        );

        ctx.fillStyle=`rgba(255,255,255,${star.alpha})`;

        ctx.fill();

    });

    for(let i=shootingStars.length-1;i>=0;i--){

        const s=shootingStars[i];

        ctx.beginPath();

        ctx.moveTo(s.x,s.y);

        ctx.lineTo(
            s.x-s.length,
            s.y-s.length
        );

        ctx.strokeStyle="rgba(180,220,255,.85)";
        ctx.lineWidth=2;

        ctx.stroke();

        s.x+=s.speed;
        s.y+=s.speed;

        if(s.y>canvas.height+200){

            shootingStars.splice(i,1);

        }

    }

    requestAnimationFrame(animateGalaxy);

}

animateGalaxy();

closeTransmission.onclick=function(){

    transmission.classList.add("hidden");

}

continueFinal.onclick=function(){

    finalSequence.classList.add("hidden");

    showLetter();

}

async function showLetter(){

    letterScreen.classList.remove("hidden");

    const letter = `Dear Mimi,

Happy 26th Birthday ❤️

I wanted to make something a little different this year.

Not just a birthday message...
Not just a gift...

But an adventure.

Every star you collected represented another reason why you're such an amazing person.

Thank you for every laugh.
Thank you for every conversation.
Thank you for every memory we've shared.

I hope this little universe reminds you how special you are.

I can't wait to make even more memories together.

Happy Birthday, Mimi.

With love,

Vash ❤️`;

    letterContent.textContent = "";

    letterPhoto1.classList.remove("show");
    letterPhoto2.classList.remove("show");

    for(const char of letter){

        letterContent.textContent += char;

        if(letterContent.textContent.length > 170){
            letterPhoto1.classList.add("show");
        }

        if(letterContent.textContent.length > 380){
            letterPhoto2.classList.add("show");
        }

        await wait(28);
    }

    finishMission.classList.remove("hidden");

}

finishMission.onclick = function(){

    showFireworks();

}

function showFireworks(){

    letterScreen.classList.add("hidden");

    document.body.innerHTML = `

    <canvas id="fireworks"></canvas>

    <div id="endingMessage">

        <h1>MISSION COMPLETE</h1>

        <h2>Happy 26th Birthday Mimi ❤️</h2>

        <h3>Thank you for playing.</h3>

        <p>Love,<br>Vash</p>

    </div>

    `;

    const canvas=document.getElementById("fireworks");
    const ctx=canvas.getContext("2d");

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

    const particles=[];

    function launch(){

        for(let i=0;i<80;i++){

            particles.push({

                x:canvas.width/2,

                y:canvas.height/2,

                dx:(Math.random()-0.5)*12,

                dy:(Math.random()-0.5)*12,

                life:100,

                size:Math.random()*4+2,

                color:`hsl(${Math.random()*360},100%,70%)`

            });

        }

    }

    launch();

    function animate(){

        ctx.fillStyle="rgba(0,0,0,.15)";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        particles.forEach(p=>{

            p.x+=p.dx;
            p.y+=p.dy;

            p.dy+=0.03;

            p.life--;

            ctx.beginPath();

            ctx.fillStyle=p.color;

            ctx.arc(p.x,p.y,p.size,0,Math.PI*2);

            ctx.fill();

        });

        for(let i=particles.length-1;i>=0;i--){

            if(particles[i].life<=0){

                particles.splice(i,1);

            }

        }

        if(particles.length<40){

            launch();

        }

        requestAnimationFrame(animate);

    }

    animate();

}