import React, { useState, useEffect } from "react";

const Home = () => {

	const [text, setText] = useState("");
	const [todos, setTodos] = useState([]);

	// Cargar tareas del servidor
	const getTodos = () => {
		fetch("https://playground.4geeks.com/todo/users/Sebasyt300tylu")
			.then(resp => resp.json())
			.then(data => setTodos(data.todos))
			.catch(error => console.log(error));
	};

	// Agregar tarea al servidor
	const addTodo = (task) => {
		fetch("https://playground.4geeks.com/todo/todos/Sebasyt300tylu", {
			method: "POST",
			body: JSON.stringify({ label: task, is_done: false }),
			headers: { "Content-Type": "application/json" }
		})
			.then(resp => resp.json())
			.then(() => getTodos())
			.catch(error => console.log(error));
	};

	// Eliminar tarea del servidor
	const deleteTodo = (id) => {
		fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
			method: "DELETE"
		})
			.then(() => getTodos())
			.catch(error => console.log(error));
	};

	// Limpiar toda la lista
	const clearAll = () => {
		todos.forEach(todo => deleteTodo(todo.id));
	};

	// Cargar tareas al iniciar
	useEffect(() => {
		getTodos();
	}, []);

	return (
		<>
			<div className="container principal-container">
				<div className="d-flex justify-content-center">
					<h2>Todo list</h2>
				</div>
				<div className="d-flex justify-content-center mb-1">
					<input
						type="text"
						onChange={(e) => setText(e.target.value)}
						value={text}
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								if (text === "") {
									alert("The input is empty");
									return;
								}
								addTodo(text);
								setText("");
							}
						}}
					/>
				</div>
				<div className="d-flex contenedor justify-content-center">
					<ul>
						{todos.map((item, index) => (
							<div key={index} className="d-flex content-container bg-dark">
								<li className="ms-2 text-white">
									<h4>{item.label}</h4>
								</li>
								<button
									className="btn boton btn-secondary rounded-5"
									onClick={() => deleteTodo(item.id)}>X</button>
							</div>
						))}
					</ul>
				</div>
				<div className="d-flex justify-content-center mt-2">
					<button className="btn btn-danger" onClick={clearAll}>
						Limpiar todo
					</button>
				</div>
			</div>
		</>
	);
};

export default Home;