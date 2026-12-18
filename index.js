let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];
/*Корректно реализовано создание элемента задачи:
создание элемента задачи, подстановка в него данных и навешивание на него обработчиков событий описано в отдельной функции createItem;
функция создания карточки createItemвозвращает готовую разметку элемента созданной задачи;
для создания элемента карточки используется template, описанный в index.html.*/

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	const savedTasks = localStorage.getItem("items");
	if (savedTasks) {
		return JSON.parse(savedTasks);
	}
	return items;
};

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");	
	textElement.textContent = item;	
	deleteButton.addEventListener("click", () => {
		clone.remove();
		const updatedItems = getTasksFromDOM();   
		saveTasks(items);
	});	
	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		const updatedItems = getTasksFromDOM();   
		saveTasks(items);
	});	
	editButton.addEventListener("click", () => {
		textElement.contentEditable = "true";
		textElement.focus();
	});	
	textElement.addEventListener("blur", () => {
		textElement.contentEditable = "false";
		const updatedItems = getTasksFromDOM();   
		saveTasks(items);
	});	
	return clone;
};


function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	let tasks = [];
	itemsNamesElements.forEach((item) => {
		tasks.push(item.textContent);
	});
	return tasks;
};

function saveTasks(tasks) {
	localStorage.setItem('items', JSON.stringify(tasks));
};

formElement.addEventListener("submit", (evt) => {
	evt.preventDefault();	
	const item = inputElement.value;
	const itemElement = createItem(item);
	listElement.prepend(itemElement);	
	const updatedItems = getTasksFromDOM();   
	saveTasks(items);	
	inputElement.value = "";
});

loadTasks().forEach((task) => {
	const itemElement = createItem(task);
	listElement.append(itemElement);
});