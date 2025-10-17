let task=document.getElementById('task')
let gallery = document.getElementById('gallery')
let addbtn=document.getElementById('addbtn')

let value= JSON.parse(localStorage.getItem('values'))||[]



function updatestorage(){
    localStorage.setItem('values',JSON.stringify(value))
    

    
}
function add(e){
    e.preventDefault()

    if(task.value==''){
        return alert("fill")
    }
    let newvalue={
        id:Date.now(),
        task:task.value,
        marked:false

        
    }
    value.push(newvalue)
    console.log(value)
     updatestorage()
    clearinput()
   
    display()
}

function display(){
    gallery.innerHTML = ''
    value.forEach((x) => {
        let div = document.createElement('div')
        div.classList.add('item')
        div.innerHTML += `
        ${x.marked ? `<p class="mark">${x.task}</p>` : x.task}
        `
        div.addEventListener('click', () => {
            if (x.marked == false) {
                x.marked = true
                updatestorage()
                display()
            } else {
                x.marked = false
                updatestorage()
                display()
            }
        })
        div.innerHTML += `
        <img onclick="deleteitem(${x.id})" width="15" src="https://logowik.com/content/uploads/images/close1437.jpg">
        `
        gallery.append(div)
    })
}




function deleteitem(id){

    let sure = confirm("do you want to delete")
    if(!sure){
        return
    }
    value=value.filter((x)=>{
     return x.id!==id
    })
    updatestorage()
    display()
}



function clearinput(){
    task.value='';
}























addbtn.addEventListener('click',add)
display()