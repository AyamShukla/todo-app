let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

let editItem = null; // store item being edited

btn.addEventListener("click", function () {
    if (inp.value.trim() === "") return;

    // If updating existing item
    if (editItem !== null) {
        editItem.firstChild.textContent = inp.value + " ";
        editItem = null;
        inp.value = "";
        btn.innerText = "Add task";
        return;
    }

    // Create new item
    let item = document.createElement("li");
    item.innerText = inp.value + " ";

    // Update button
    let updateBtn = document.createElement("button");
    updateBtn.innerText = "update";
    updateBtn.classList.add("edit"); // keep class name same

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(updateBtn);
    item.appendChild(delBtn);
    ul.appendChild(item);

    inp.value = "";
});

ul.addEventListener("click", function (event) {
    let target = event.target;

    // DELETE
    if (target.classList.contains("delete")) {
        let listItem = target.parentElement;
        listItem.remove();
    }

    // UPDATE (edit functionality)
    if (target.classList.contains("edit")) {
        let listItem = target.parentElement;

        let text = listItem.firstChild.textContent.trim();

        inp.value = text;
        editItem = listItem;

        btn.innerText = "Update Task";
    }
});