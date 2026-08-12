let todoList = [
  // {
  //   names: 'make dinner',
  //   duedate:'22-04-2020'
  // },
  // {
  //   names: 'wash basin',
  //   duedate: '23-05-2029'
  // }
];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const { names, duedate } = todoObject;
    const html = `
    <div>${names}</div> 
    <div>${duedate}</div>
    <button onclick="
    todoList.splice(${i},1);
    renderTodoList();
    " class= "js-delete-button"> Delete</button>
    `;
    todoListHTML += html;
  }
  document.querySelector('.js-todoListHTML').innerHTML = todoListHTML;
}

function addButton() {
  const inputElement = document.querySelector('.js-input-box');
  const names = inputElement.value;

  const dateInputElement = document.querySelector('.js-date');
  const duedate = dateInputElement.value;

  todoList.push({ names, duedate });
  console.log(todoList);

  inputElement.value = '';
  dateInputElement.value = '';
  renderTodoList();
}