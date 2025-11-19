let deleteButton=document.getElementById("delete-button")

deleteButton.addEventListener("click",(eve)=>{
    let userConfirm=confirm("Est ce que vous pouvez supprimé cette tache")
    if(!userConfirm){
        eve.preventDefault();
    }
})

let tablesTasks=document.getElementById("tasks")
let searchButton=document.getElementById("search")

searchButton.addEventListener("click",(eve)=>{
    eve.preventDefault();
    let childrens=tablesTasks.children
    let res=[]
    for(let i=0;i<childrens.length;i++){
        console.log(childrens[i])
    }
})
