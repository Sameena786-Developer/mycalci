//   let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
//   function addTask(){
//             let item=document.getElementById("taskInput").value;
//             tasks.push({text:item,done:false});//store in array
//             localStorage.setItem("tasks",JSON.stringify(tasks));//save in browser
//             showTask();
//         }
//         function showTask(){
//             let taskList=document.getElementById("taskList");
//             taskList.innerHTML="";
//             tasks.forEach(function(item){
//             let ele=document.createElement("li");
//             ele.innerText=item.text;

//             let checkbox = document.createElement("input");
//             checkbox.type = "checkbox";
//             checkbox.checked = item.done;

//             checkbox.onclick = function() {
//             item.done = checkbox.checked;
//             localStorage.setItem("tasks", JSON.stringify(tasks));
// };

//             let dltbtn=document.createElement("button");
//             dltbtn.innerText="Delete";
//             dltbtn.onclick=function(){
//                 let index=tasks.indexOf(item);
//                 tasks.splice(index,1);
//                 localStorage.setItem("tasks",JSON.stringify(tasks));
//                 showTask();
//             };
//                 ele.appendChild(dltbtn);
//                 taskList.appendChild(ele);
//            });
//         }
//         showTask
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    let input = document.getElementById("taskInput");
    let item = input.value;

    if (item.trim() === "") return; // prevent empty

    // store as object
    tasks.push({ text: item, done: false });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = ""; // ✅ clear input field

    showTask();
}

function showTask() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(function(item) {
        let ele = document.createElement("li");

        // checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.done;

        checkbox.onclick = function() {
            item.done = checkbox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTask();
        };

        // text
        let span = document.createElement("span");
        span.innerText = item.text;

        if (item.done) {
            span.style.textDecoration = "line-through";
        }

        // delete button
        let dltbtn = document.createElement("button");
        dltbtn.innerText = "Delete";

        dltbtn.onclick = function() {
            let index = tasks.indexOf(item);
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTask();
        };

        ele.appendChild(checkbox);
        ele.appendChild(span);
        ele.appendChild(dltbtn);

        taskList.appendChild(ele);
    });
}

// show tasks on page load
showTask();