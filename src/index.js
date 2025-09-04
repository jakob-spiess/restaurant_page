import { pageLoad } from "./pageLoad";
import { showMenu } from "./menu";
import { showContact } from "./contact";

pageLoad();

const menuButton = document.querySelector('.menu');

menuButton.addEventListener('click', () => {
  console.log('Menu button was clicked!');
  showMenu();
});

const homeButton = document.querySelector('.home');

homeButton.addEventListener('click', (event) => {
    console.log('Home button was clicked');
    pageLoad();
})