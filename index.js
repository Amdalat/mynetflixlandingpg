const footerlinks = ["Questions? Contact us.", "FAQ", "Help Center", "Account", "Media Center", "Investor Relations", "Jobs", "Ways to Watch", "Terms of Use", "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us", "Speed Test", "Legal Notices", "Only on Netflix"];

const imgs= ["imgs/IMG_20191025_224137.jpg", "imgs/IMG_20191027_225646.jpg", "imgs/IMG_20191027_225749.jpg", "imgs/IMG_20191027_225737.jpg", "imgs/IMG_20191027_225715.jpg", "imgs/IMG_20191027_225704.jpg", "imgs/IMG_20191027_225802.jpg", "imgs/IMG_20191027_225822\ \(2\).jpg", "imgs/IMG_20191028_180408.jpg", "imgs/IMG_20191220_114600.jpg"];

const faqques = [     
    {ques: "What is Netflix?", ans: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sapiente quisquam tempora veniam accusantium eius, quo laudantium. Porro voluptate aperiam deserunt voluptatum nostrum eaque dolorem velit et, non nam consequatur quasi?"},
    {ques: "What is Netflix2?", ans: "Lorem2 ipsum dolor sit amet consectetur, adipisicing elit. Sapiente quisquam tempora veniam accusantium eius, quo laudantium. Porro voluptate aperiam deserunt voluptatum nostrum eaque dolorem velit et, non nam consequatur quasi?"},
    {ques: "What is Netflix3?", ans: "Lorem3 ipsum dolor sit amet consectetur, adipisicing elit. Sapiente quisquam tempora veniam accusantium eius, quo laudantium. Porro voluptate aperiam deserunt voluptatum nostrum eaque dolorem velit et, non nam consequatur quasi?"},
    {ques: "What is Netflix4?", ans: "Lorem4 ipsum dolor sit amet consectetur, adipisicing elit. Sapiente quisquam tempora veniam accusantium eius, quo laudantium. Porro voluptate aperiam deserunt voluptatum nostrum eaque dolorem velit et, non nam consequatur quasi?"},
    {ques: "What is Netflix5?", ans: "Lorem5 ipsum dolor sit amet consectetur, adipisicing elit. Sapiente quisquam tempora veniam accusantium eius, quo laudantium. Porro voluptate aperiam deserunt voluptatum nostrum eaque dolorem velit et, non nam consequatur quasi?"},
    {ques: "What is Netflix6?", ans: "Lorem6 ipsum dolor sit amet consectetur, adipisicing elit. Sapiente quisquam tempora veniam accusantium eius, quo laudantium. Porro voluptate aperiam deserunt voluptatum nostrum eaque dolorem velit et, non nam consequatur quasi?"},
];

const footerlinkdiv = document.getElementById("linkflexed");
const faqlistdiv = document.getElementById("faqlist");
const trendsdiv = document.getElementById("trends");
const scrollbtns = document.getElementsByClassName("scrollbtn");
const submitemailbtn = document.querySelectorAll(".submitemail");

// console.log(submitemailbtn);

let imgcount = 1;
let horizontalOffset;
localStorage.removeItem("temporary");



footerlinks.splice(1).forEach((link)=>{
    // const test = link.split(" ").join("_");
    const newlink = document.createElement("a");
    newlink.href = `#`; 
    // newlink.href = `/${test}`; 
    newlink.textContent = link;
    footerlinkdiv.appendChild(newlink);

    // console.log(newlink);    
    // console.log(footerlinkdiv);
})

imgs.forEach((img)=>{
    const newimgdiv = document.createElement("div");
    newimgdiv.classList.add("trendcard");
    newimgdiv.innerHTML = `<div>${imgcount}</div>`;

    newimgdiv.style.backgroundImage = `url(${img})`;

    trendsdiv.appendChild(newimgdiv)
    imgcount++;
})

trendsdiv.addEventListener('scroll', ()=>{
    const maxscroll = trendsdiv.scrollWidth-trendsdiv.clientWidth;
    horizontalOffset = trendsdiv.scrollLeft;
    
    if (horizontalOffset < 40) {
        scrollbtns[0].classList.add("invisiblediv");
    } else{
        scrollbtns[0].classList.remove("invisiblediv");
        // console.log(maxscroll, horizontalOffset);

    }

    if (Math.floor(horizontalOffset) == maxscroll
    ) {
        scrollbtns[1].classList.add("invisiblediv");
    } else if (horizontalOffset < maxscroll
    ) {
        scrollbtns[1].classList.remove("invisiblediv");
    }
})

scrollbtns[0].addEventListener('click', ()=>{
    console.log("left");
    trendsdiv.scrollLeft -= 200;
})
scrollbtns[1].addEventListener('click', ()=>{
    console.log("right");
    const maxscroll = trendsdiv.scrollWidth-trendsdiv.clientWidth;
    trendsdiv.scrollLeft += 200;
})

faqques.forEach((ques)=>{
    const newcarddiv = document.createElement("div");
    newcarddiv.classList.add("faqcard");

    const newquesdiv = document.createElement("div");
    newquesdiv.classList.add("faqques");
    newquesdiv.innerHTML = `<p style="font-size: 25px;">${ques.ques}</p>`;

    const newbtn = document.createElement("button");
    newbtn.innerText = '+';

    const newansdiv = document.createElement("div");
    newansdiv.classList.add("faqans");
    newansdiv.classList.add("hidediv");
    newansdiv.innerHTML = `<p>${ques.ans}</p>`;


    faqlistdiv.appendChild(newcarddiv);
    newcarddiv.appendChild(newquesdiv);
    newcarddiv.appendChild(newansdiv);
    newquesdiv.appendChild(newbtn);

    newbtn.addEventListener('click', (e)=>{
        const btnn = e.currentTarget.parentElement.nextElementSibling;
        btnn.classList.toggle("hidediv");
    })
})

// [...submitemailbtn]
submitemailbtn.forEach((item)=>{
    item.addEventListener('click', ()=>{
        // const aa = item.previousElementSibling.firstElementChild.value;
        const aa = item.parentElement.previousElementSibling.firstElementChild.value
        // console.log();
        console.log(aa, item.textContent);
        localStorage.setItem("temporary", JSON.stringify([aa]));
    });
})