let taskInput = document.getElementById("taskInput")
let categorySelection = document.getElementById("categorySelection")
let prioritySelection = document.getElementById("prioritySelection")
let addtaskBtn = document.getElementById("addtaskBtn")
let taskList = document.getElementById("taskList")

let tasks =[]
let editingIndex = null

let filterCategory = document.getElementById("filterCategory")
let filterPriority = document.getElementById("filterPriority")

let taskCounter = document.getElementById("taskCounter")

let searchInput = document.getElementById("searchInput")

addtaskBtn.addEventListener("click", ()=>{
	let taskTitle = taskInput.value.trim()
	let selectedCategory = categorySelection.value
	let selectedPriority = prioritySelection.value
	if (taskTitle === "") {
		return alert("Enter a valid input")
	}
	let task = {
		title: taskTitle,
		category: selectedCategory,
		priority: selectedPriority,
		completed: false
	}

	if (editingIndex === null) {
		tasks.push(task)			
	}
	else{
		tasks[editingIndex] = task
	}
	editingIndex = null
	saveTasks()
	renderTasks()
	clearForm()
})

filterCategory.addEventListener("change", ()=>{
	renderTasks()
	})

filterPriority.addEventListener("change", ()=>{
	renderTasks()
	})

searchInput.addEventListener("input", ()=>{
		renderTasks()
	})

function saveTasks(){
	localStorage.setItem("tasks", JSON.stringify(tasks))
	}

function loadTasks(){
	let savedTasks = localStorage.getItem("tasks")

	if (savedTasks !== null) {
		tasks = JSON.parse(savedTasks)
		}
	}

loadTasks()
renderTasks()

function renderTasks(){
	let totalTasks = tasks.length;
	let completedTasks = tasks.filter((task)=>{
		return task.completed === true
	}).length
	
	let remainingTasks = totalTasks - completedTasks

	taskCounter.textContent = `Total Tasks: ${totalTasks},
								completed Tasks: ${completedTasks},
								Remaining Task(s): ${remainingTasks}`

	let searchText = searchInput.value

	tasks.filter((task)=>{
		return task.title.toLowerCase()
			.includes(searchText.toLowerCase())
	})


	taskList.innerHTML = "";
	let filteredTasks = getFilteredTasks()

	for (let i = 0; i < filteredTasks.length; i++) {
		let task = filteredTasks[i]

		let li = document.createElement("li")
		if (task.completed) {
			li.style.textDecoration = "line-through"
			li.style.color = "gray"
		}

		li.textContent = `${task.title} | ${task.category} | ${task.priority}`
		
		let deleteBtn = document.createElement("button")
		deleteBtn.textContent = "Delete"

		let editBtn = document.createElement("button")
		editBtn.textContent = "Edit"

		let completeBtn = document.createElement("button")
		completeBtn.textContent = "✓"
		editBtn.textContent = "Edit"

		completeBtn.addEventListener("click", ()=>{
			let originalTaskIndex = tasks.indexOf(task)
			tasks[originalTaskIndex].completed = 
			!tasks[originalTaskIndex].completed 
			saveTasks()
			renderTasks()
		})

		editBtn.addEventListener("click", ()=>{
			taskInput.value = task.title
			categorySelection.value = task.category
			prioritySelection.value = task.priority
			let originalTaskIndex = tasks.indexOf(task)
			editingIndex = originalTaskIndex
			saveTasks()
			renderTasks()
		})

		deleteBtn.addEventListener("click", ()=>{
			let originalTaskIndex = tasks.indexOf(task)
			tasks.splice(originalTaskIndex,1)
			editingIndex = null
			saveTasks()
			renderTasks()
		})

		li.appendChild(completeBtn)
		li.appendChild(editBtn)
		li.appendChild(deleteBtn)

		taskList.appendChild(li)
	}	
}

function clearForm(){
	taskInput.value = ""
}

function getFilteredTasks(){
	let selectedCategory = filterCategory.value
	let selectedPriority = filterPriority.value
	let searchText = searchInput.value
	
	return tasks.filter((task)=>{

		let categoryMatch = 
			selectedCategory === "all" ||
			selectedCategory === task.category

		let priorityMatch = 
			selectedPriority === "all" ||
			selectedPriority === task.priority

		let searchMatch =
			task.title.toLowerCase().includes(searchText.toLowerCase())

		return categoryMatch && priorityMatch && searchMatch
		})

}
