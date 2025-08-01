const submitbtn = document.getElementsByTagName('button')[0];
let umm = JSON.parse(localStorage.getItem("temporary"));

submitbtn.addEventListener('click', (e)=>{
    const emaildiv = document.getElementById('email');
    const passworddiv = document.getElementById('password');
    e.preventDefault();

    const email = emaildiv.value;
    const password = passworddiv.value;
    console.log(email, password);
        checksignin(email, password);
    return (email, password);
});

function checksignin(email, password) {
    let storage = getlocalstorage();
    if (email == '' || password == '') {
        alert('fill in your details');        
    } else{
        let emailstorage = [];
        emailstorage = storage.map((item)=>{
            return item.email;
        })
        console.log(emailstorage);

        if (emailstorage.includes(email)) {
            alert('this email exists'); 
        } else{
            addtolocalstorage(email, password)
            clearinputs();
        }
    }
}
 
function getlocalstorage() {
    const storage = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')): []; 
    return storage;
}

function addtolocalstorage(email, password) {
    let storage = getlocalstorage();
    const item = {email, password};
    storage.push(item);        
    localStorage.setItem('users', JSON.stringify(storage));
    console.log('adding:', storage);   
    alert('successfully signed up');
    history.back();
}

window.addEventListener("load", ()=>{
    const emaildiv = document.getElementById('email');
    emaildiv.value = umm[0];
})