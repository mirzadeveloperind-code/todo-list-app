
document.getElementById("myform").addEventListener("submit", function(e) {

    e.preventDefault();

    // Get input value
    let task = document.getElementById("gsearch").value.trim();

    let message = document.getElementById("message");

    let tasklist = document.getElementById("tasklist");

    // Check empty input
    if (task === "") {
        message.innerHTML = "Please enter a task!";
        message.style.color = "red";
        return;
    }

    message.innerHTML = "";

    // Create list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;
    span.classList.add("task-text");

    // Complete task
    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed");
    });

    // Create delete button
    let deletebtn = document.createElement("button");
    deletebtn.innerText = "Delete";
    deletebtn.classList.add("deletebtn");

    // Delete task
    deletebtn.addEventListener("click", function() {
        li.remove();
    });

    // Add elements to list
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deletebtn);

    tasklist.appendChild(li);

    // Clear input
    document.getElementById("gsearch").value = "";

});
