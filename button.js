document.addEventListener("DOMContentLoaded", function () {
    const inputBox = document.getElementById("itemInput");
    const addButton = document.getElementById("addButton");
    const itemList = document.getElementById("itemList");

    addButton.addEventListener("click", addItem);

    function addItem() {
        const inputValue = inputBox.value.trim();

        if (inputValue === "") {
            alert("Please enter some text");
            return;
        }

        const li = document.createElement("li");
        li.textContent = inputValue;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(deleteBtn);
        itemList.appendChild(li);

        inputBox.value = "";
    }
});
