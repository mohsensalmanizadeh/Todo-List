// get elements
const addTodoButton = document.querySelector(".btn__new--task");
const addInput = document.getElementById("add__input");
const todoList = document.querySelector(".todo__list");
const editFormWrapper = document.querySelector(".todo__form--edit");
const editInput = document.getElementById("edit__input");
const editForm = document.querySelector(".form__edit--task");
const errorMessage = document.querySelector(".error__message");

// all todos to show
const todos = JSON.parse(localStorage.getItem("todos")) || [];
// save todos into local storage
const saveTodosToLocalStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};
const displayTodos = () => {
  todoList.innerHTML = "";
  // get all todos from todos array and show it
  todos.forEach((todo, index) => {
    const todoItem = document.createElement("li");

    todoItem.classList = "todo__item";

    todoItem.innerHTML = `
       <span class="todo__text">${todo}</span>

          <div class="todo__item--btns">
            <!-- edit button -->
            <button type="button" class="btn__edit" data-index=${index} onclick="editTodo(this)">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <!-- delete button -->
            <button type="button" class="btn__delete" data-index=${index} onclick="deleteTodo(this)" >
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
    `;

    todoList.appendChild(todoItem);
  });

  if (todos.length === 0) {
    errorMessage.classList.add("is-visible");
    errorMessage.textContent = "Todo List Is Empty";
  }
};

displayTodos();

// add new todo
addTodoButton.addEventListener("click", (e) => {
  e.preventDefault();
  const value = addInput.value.trim();

  // if value was correct add new todo into todolist
  if (value !== "") {
    // add new todo value into todos array
    todos.push(value);
    // save todos to local storage and update todos
    saveTodosToLocalStorage();
    // show todos
    displayTodos();
    // reset todo input value
    addInput.value = "";
    errorMessage.classList.remove("is-visible");
  } else {
    // if input whas empty
    errorMessage.classList.add("is-visible");

    errorMessage.textContent = "For God Sake Write Somthing";

    errorMessage.classList.add("alert__animation");

    errorMessage.addEventListener("animationend", () => {
      errorMessage.classList.remove("alert__animation");
    });
  }
});

// delete todo
const deleteTodo = (btn) => {
  const index = btn.dataset.index;

  todos.splice(index, 1);
  // save exist todos to local storage
  saveTodosToLocalStorage();
  // show exist todos
  displayTodos();
};

// edit todo

const editTodo = (btn) => {
  // get index of clicked todo and show edit form
  const index = btn.dataset.index;
  editInput.value = todos[index];
  // show edit form
  editFormWrapper.classList.add("show__edit--container");
  // set dataset into editInput to save it later
  editInput.dataset.index = index;
  editInput.focus();
};

editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // hide edit form
  editFormWrapper.classList.remove("show__edit--container");
  // get index of clicked todo
  const todoIndex = editInput.dataset.index;

  // edit clicked todo form todos array
  todos[todoIndex] = editInput.value;
  // show alert when edit input is empty
  if (editInput.value === "") {
    errorMessage.classList.add("is-visible");
    errorMessage.textContent = "edit input cant be empty";
    return;
  }
  // save exist todos to local storage
  saveTodosToLocalStorage();
  // update and set edited todo into dom
  displayTodos();
});

// close edit form when click outside of input

editFormWrapper.addEventListener("click", (e) => {
  const id = e.target.getAttribute("id");

  if (id === "form-wrapper") {
    editFormWrapper.classList.remove("show__edit--container");
    editInput.value = "";
  }
});
