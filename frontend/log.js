const signinButton = document.querySelector("#signin");
const loginButton = document.querySelector("#login");
import config from './config.js';

signinButton.addEventListener('click',async function(){
    let result = await fetch(`${config.protocol}://${config.server}:3000/signin`,{
        method: "POST",
        headers: {
            "Content-Type":"application/json"
        },
        body: JSON.stringify(getForm())
    });
    let data = await result.json();
    if(result.status === 201){
        document.querySelector('.message').innerHTML = data.message;
    }
});

loginButton.addEventListener('click',async function(){
    let result = await fetch(`${config.protocol}://${config.server}:3000/login`,{
        method: "POST",
        headers: {
            "Content-Type":"application/json"
        },
        body: JSON.stringify(getForm())
    });
    let data = await result.text();
    if(result.status === 200){
        localStorage.setItem('token',data);
        window.location.assign('chat.html');
    }
});

function getForm(){
    return {
        email: document.querySelector('#email').value,
        password: document.querySelector('#password').value
    }
}
