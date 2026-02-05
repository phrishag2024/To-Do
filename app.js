function addTask() {
    const input = document.getElementById('taskInput'); // get the input box
    const taskText = input.value; // get the text typed

    if (taskText === "") {
        alert("Please enter a task!"); // warning if input is empty
        return;
    }

    const li = document.createElement('li'); // create a new list item
    li.textContent = taskText; // set the text of the task

    li.onclick = function() {
        this.remove(); // remove task when clicked
    }

    document.getElementById('taskList').appendChild(li); // add task to the list
    input.value = ""; // clear the input box
}
