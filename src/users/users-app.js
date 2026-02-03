import { renderModal } from "./presentation/rendel-modal/render-modal";
import { renderAddButton } from "./presentation/render-add-button/render-add-button";
import { renderbutton } from "./presentation/render-buttons/render-buttons";
import { renderTable } from "./presentation/render-table/render-table";
import usersStore from "./store/users-store";
import { saveUser } from "./use-cases/save-user";


/**
 * 
 * @param {} element 
 */
export const UsersApp = async(element)=>{
    element.innerHTML = 'loading...';
    await usersStore.loadNextPage();
    element.innerHTML= '';
    renderTable(element)
    renderbutton(element);
    renderAddButton(element);
    renderModal(element, async (userLike ) =>{
        const user = await saveUser(userLike);
        console.log(user);
        usersStore.onUserChanged(user);
        renderTable();
    });


}