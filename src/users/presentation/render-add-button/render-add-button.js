import { showModal } from '../rendel-modal/render-modal';
import './render-add-button.css';

/**
 * 
 * @param {elementHTML} element 
 */
export const renderAddButton= (element) =>{

    const fabButton = document.createElement('button');
    fabButton.innerText= '+';
    fabButton.classList.add('fab-button');

    element.append(fabButton)

    //TODO 
    fabButton.addEventListener('click', ()=>{
        showModal();
    })
    
}