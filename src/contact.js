function showContact () {
    const body = document.querySelector('body');
    body.classList.remove('menuBody');

    const outerMostDiv = document.createElement('div');
    
    const contactHeader = document.createElement('h3');
    const contactHeaderText = document.createTextNode('Contact Information:');
    contactHeader.appendChild(contactHeaderText);

    const contactInfo1 = document.createElement('p');
    let contactInfoText = document.createTextNode('Street: 7309 Ventnor Ave');
    contactInfo1.appendChild(contactInfoText);
    const contactInfo2 = document.createElement('p');
    contactInfoText = document.createTextNode('City/Town: Ventnor City');
    contactInfo2.appendChild(contactInfoText);
    const contactInfo3 = document.createElement('p');
    contactInfoText = document.createTextNode('State/Province/Region: New Jersey');
    contactInfo3.appendChild(contactInfoText);

    outerMostDiv.appendChild(contactHeader);
    outerMostDiv.appendChild(contactInfo1);
    outerMostDiv.appendChild(contactInfo2);
    outerMostDiv.appendChild(contactInfo3);

    const content = document.getElementById('content');
    content.innerHTML = "";
    content.appendChild(outerMostDiv);    
}

export { showContact };