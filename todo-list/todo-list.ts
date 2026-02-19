import * as readline from "readline";

// Define Todo type
type Todo = {
  id: number;
  text: string;
  priority: "high" | "medium" | "low";
  done: boolean;
}

// Store todos in memory (array)
let todos: Todo[] = [];

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Add a new todo
const addTodo = (): void => {
  rl.question("Enter task: ", (text: string) => {

    rl.question("Priority (high/medium/low): ", (priorityInput: string) => {

      const priority =
        priorityInput === "high" ||
        priorityInput === "medium" ||
        priorityInput === "low"
          ? priorityInput
          : "low";

      const newTodo: Todo = {
        id: Date.now(),
        text: text.trim(),
        priority,
        done: false
      };

      todos.push(newTodo);
      console.log("✓ Task added successfully!\n");
      showMenu();
    });
  });
};

// List all todos
const listTodos = (): void => {
  console.clear();
  console.log("\n=== Todo List App ===");
  console.log("Commands: add, list, update, remove, done, clear, count, exit\n");

  if (todos.length === 0) {
    console.log("No todos yet!\n");
  } else {
    console.log("Your Todos:");
    todos.forEach((todo: Todo) => {

      console.log(`${todo.id}. [${todo.done ? "✓" : " "}] ${todo.text} (${todo.priority})`);
    });
    console.log("");
  }

  process.stdout.write("> ");
  rl.question("", (command: string) => {
    handleCommand(command);
  });
};

// Remove a todo
const removeTodo = (): void => {
  rl.question("Enter task ID to remove: ", (input: string) => {
    const id: number = parseInt(input);

    // Use filter to create new array without the todo
    const updatedTodos: Todo[] = todos.filter((todo: Todo) => todo.id !== id);

    if (updatedTodos.length === todos.length) {
      console.log("Task not found!\n");
    } else {
      todos = updatedTodos;
      console.log("Task removed successfully!\n");
    }

    showMenu();
  });
};

const updateTodo = (): void => {
  rl.question("Enter task ID to update: ", (input: string) => {
    const id = parseInt(input);

    const todo = todos.find(t => t.id === id);

    if (!todo) {
      console.log("Task not found!\n");
      return showMenu();
    }

    rl.question("Enter new text: ", (newText: string) => {
      todo.text = newText;
      console.log("Task updated!\n");
      showMenu();
    });
  });
};

// Mark done
const markDone = (): void => {
  rl.question("Enter task ID to mark as done: ", (input: string) => {
    const id = parseInt(input);

    const todo = todos.find(t => t.id === id);

    if (!todo) {
      console.log("Task not found!\n");
    } else {
      todo.done = true;
      console.log("Task marked as complete!\n");
    }

    showMenu();
  });
};

// Clear all
const clearAll = (): void => {
  todos = [];
  console.log("All todos cleared!\n");
  showMenu();
};


// Count todos
const countTodos = (): void => {
  console.log(`Total todos: ${todos.length}\n`);
  showMenu();
};

// Handle command logic
const handleCommand = (command: string): void => {
  switch (command.trim().toLowerCase()) {
    case "add":
      addTodo();
      break;
    case "list":
      listTodos();
      break;
    case "remove":
      removeTodo();
      break;
    case "update":
      updateTodo();
      break;
    case "done":
      markDone();
      break;
    case "clear":
      clearAll();
      break;
    case "count":
      countTodos();
      break;
    case "exit":
      console.log("Goodbye!");
      rl.close();
      break;
    default:
      console.log("Unknown command\n");
      showMenu();
  }
};

// Show menu and handle commands
const showMenu = (): void => {
  console.clear();
  console.log("\n=== Todo List App ===");
  console.log("Commands: add, list, update, remove, done, clear, count, exit\n");
  process.stdout.write("> ");
  rl.question("", (command: string) => {
    handleCommand(command);
  });
};

// Start the app
console.log("\n=== Todo List App ===");
console.log("Commands: add, list, update, remove, done, clear, count, exit\n");
showMenu();