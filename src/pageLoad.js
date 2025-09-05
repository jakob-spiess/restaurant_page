import krustyKrab from "../assets/The_Krusty_Krab.png";

function pageLoad() {
    const body = document.querySelector('body');
    body.classList.remove('menuBody');

    const h1 = document.createElement('h1');
    const h1text = document.createTextNode('Welcome to the Krusty Krab!');
    h1.appendChild((h1text));

    const h2 = document.createElement('h2');
    const h2text = document.createTextNode('Here you will find the best krab burgers.');
    h2.appendChild(h2text);

    const p = document.createElement('p');
    const ptext = document.createTextNode('Feel free to use the navbars and find out about the ethical & ecological sourcing of our ingredients.');
    p.appendChild(ptext);

    const pic = document.createElement('img');
    pic.setAttribute('src', krustyKrab);


    const content = document.getElementById('content');
    content.innerHTML = "";
    content.appendChild(h1);
    content.appendChild(h2);
    content.appendChild(p);
    content.appendChild(pic);
}

export { pageLoad };

/*
        <h1>Welcome to the Krusty Krab!</h1>
        <h2>Here you will find the best krab burgers</h2>
        <p>Feel free to use the navbars and find out about the ethical & ecological sourcing of our ingredients.</p>
        <img src="../assets/The_Krusty_Krab.png" alt="picture of the krusty krab">
*/


//remove shortly
/*const render = 'we rendered';

export { render };*/
