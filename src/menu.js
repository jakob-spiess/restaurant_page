// maybe import some pictures here for the individual items
import "./menuStyle.css";

function showMenu() {
    const outerMostDiv = document.createElement('div');
    outerMostDiv.classList.add('outerDiv');

    const burgerDiv = document.createElement('div');
    const burgerTitle = document.createElement('h3');
    const burgerTitleText = document.createTextNode('Krab Burgers');
    const burgerDescr = document.createElement('p');
    const burgerDescrText = document.createTextNode('These Burgers are the best in the biz and will give you a heart attack instantly, on your money back!');
    burgerDescr.appendChild(burgerDescrText);
    burgerTitle.appendChild(burgerTitleText);
    burgerDiv.appendChild(burgerTitle);
    burgerDiv.appendChild(burgerDescr);


    const friesDiv = document.createElement('div');
    const friesTitle = document.createElement('h3');
    const friesTitleText = document.createTextNode('Fries');
    const friesDescr = document.createElement('p');
    const friesDescrText = document.createTextNode('These fries are finga lickin\' good!');
    friesTitle.appendChild(friesTitleText);
    friesDescr.appendChild(friesDescrText);
    friesDiv.appendChild(friesTitle);
    friesDiv.appendChild(friesDescr);

    const fishDiv = document.createElement('div');
    const fishTitle = document.createElement('h3');
    const fishTitleText = document.createTextNode('Fish');
    const fishDescr = document.createElement('p');
    const fishDescrText = document.createTextNode('This fish is pretty bad to be honest.');
    fishTitle.appendChild(fishTitleText);
    fishDescr.appendChild(fishDescrText);
    fishDiv.appendChild(fishTitle);
    fishDiv.appendChild(fishDescr);

    outerMostDiv.appendChild(burgerDiv);
    outerMostDiv.appendChild(friesDiv);
    outerMostDiv.appendChild(fishDiv);

    const content = document.getElementById('content');
    content.innerHTML = "";
    content.appendChild(outerMostDiv);

    const body = document.querySelector('body');
    body.classList.add('menuBody');
}

export { showMenu };