var taskInput = document.getElementById("input")
var addBtn = document.getElementById("btn")
var taskList = document.getElementById("task-list")
addBtn.addEventListener("click", () => {
    var taskText = taskInput.value

    if (taskText === "") {
    alert("Uh oh! You have to put a task before clicking the add button!")
    return
    }
    
    // Create list item
    var li = document.createElement("li")
    // Create task text
    var span = document.createElement("span")
    span.textContent = taskText
    // Create delete button
    var deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.classList.add("delete-btn")
    // Add delete functianlity
    deleteBtn.addEventListener("click", () => {
        li.remove()
    })
    // Add elements in li
    li.appendChild(span)
    li.appendChild(deleteBtn)
    // Add li to list
    taskList.appendChild(li)
    // Clear input
    taskInput.value = ""
})