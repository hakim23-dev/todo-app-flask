let deleteButton=document.getElementById("delete-button")

deleteButton.addEventListener("click",(eve)=>{
    let userConfirm=confirm("Est ce que vous pouvez supprimé cette tache")
    if(!userConfirm){
        eve.preventDefault();
    }
})


let tablesTasks=document.querySelectorAll(".tasks-title")
let searchButton=document.getElementById("search")
let searchForm=document.getElementById("search-form")
let tableBody=document.getElementById("tasks")
let errorMsg=document.querySelector(".error-msg")

searchForm.addEventListener("submit",(eve)=>{
    eve.preventDefault();
    let searched=document.getElementById("title").value
    let res={
        id:null,
        title:null,
        done:null,
    }
    if(searched===""){
        errorMsg.innerText="le titre ne doit pas etre vide";
        return false
    }
    for(let i=0;i<tablesTasks.length;i++){
        if(tablesTasks[i].innerText===searched){
            res.id=tablesTasks[i].previousElementSibling.innerText
            res.title=tablesTasks[i].innerText
            res.done=tablesTasks[i].nextElementSibling.innerText
        }
    }
    if(res.done===null && res.id===null && res.title===null){
        tableBody.innerHTML=`<tr><td colspan="4">Aucune tâche pour le moment</td></tr>`;
        return false;
    }

    tableBody.innerHTML=`
    <tr>
        <td class="task-id">${res.id} </td>
        <td class="tasks-title">${res.title}</td>
        <td class="task-done">${res.done ? "Done":"Not yet"}</td>
        <td>
            <form action="{{url_for('update_task',task_id=task.id)}}" method="GET">
                <button>Terminer</button>
            </form>
        </td>
        <td>
            <form action="{{url_for('delete_task',task_id=task.id)}}" method="GET">
                <button id="delete-button">Supprimer</button>
            </form>
        </td>
    </tr>
    `

})
