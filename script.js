/* =========================================
   GET HTML ELEMENTS
   ========================================= */

const taskInput =
    document.getElementById("taskInput");

const addButton =
    document.getElementById("addButton");

const taskList =
    document.getElementById("taskList");

const taskCounter =
    document.getElementById("taskCounter");

const filterButtons =
    document.querySelectorAll(".filter-button");


/* =========================================
   CURRENT FILTER
   ========================================= */

let currentFilter = "all";


/* =========================================
   ADD TASK
   ========================================= */

function addTask() {

    const taskText =
        taskInput.value.trim();


    /* Prevent empty tasks */

    if (taskText === "") {

        alert("Please enter a task.");

        return;
    }


    /* Create task */

    const listItem =
        document.createElement("li");

    listItem.className =
        "task-item";


    /* Create task text */

    const taskTextElement =
        document.createElement("span");

    taskTextElement.className =
        "task-text";

    taskTextElement.textContent =
        taskText;


    /* Create delete button */

    const deleteButton =
        document.createElement("button");

    deleteButton.className =
        "delete-button";

    deleteButton.textContent =
        "Delete";


    /* =====================================
       COMPLETE TASK
       ===================================== */

    taskTextElement.addEventListener(
        "click",
        function () {

            taskTextElement.classList.toggle(
                "completed"
            );

            updateCounter();

            applyFilter();

        }
    );


    /* =====================================
       DELETE TASK
       ===================================== */

    deleteButton.addEventListener(
        "click",
        function () {

            listItem.remove();

            updateCounter();

        }
    );


    /* Add elements to task */

    listItem.appendChild(
        taskTextElement
    );

    listItem.appendChild(
        deleteButton
    );


    /* Add task to list */

    taskList.appendChild(
        listItem
    );


    /* Clear input */

    taskInput.value = "";


    /* Update counter */

    updateCounter();

}


/* =========================================
   UPDATE COUNTER
   ========================================= */

function updateCounter() {

    const tasks =
        document.querySelectorAll(
            ".task-item"
        );


    let remainingTasks = 0;


    tasks.forEach(
        function (task) {

            const taskText =
                task.querySelector(
                    ".task-text"
                );


            if (
                !taskText.classList.contains(
                    "completed"
                )
            ) {

                remainingTasks++;

            }

        }
    );


    if (remainingTasks === 1) {

        taskCounter.textContent =
            "1 task remaining";

    } else {

        taskCounter.textContent =
            remainingTasks +
            " tasks remaining";

    }

}


/* =========================================
   FILTER TASKS
   ========================================= */

function applyFilter() {

    const tasks =
        document.querySelectorAll(
            ".task-item"
        );


    tasks.forEach(
        function (task) {

            const completed =
                task.querySelector(
                    ".task-text"
                ).classList.contains(
                    "completed"
                );


            if (currentFilter === "all") {

                task.style.display =
                    "flex";

            }

            else if (
                currentFilter === "active"
            ) {

                if (completed) {

                    task.style.display =
                        "none";

                } else {

                    task.style.display =
                        "flex";

                }

            }

            else if (
                currentFilter === "completed"
            ) {

                if (completed) {

                    task.style.display =
                        "flex";

                } else {

                    task.style.display =
                        "none";

                }

            }

        }
    );

}


/* =========================================
   FILTER BUTTON EVENTS
   ========================================= */

filterButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {


                /* Change active button */

                filterButtons.forEach(
                    function (btn) {

                        btn.classList.remove(
                            "active-filter"
                        );

                    }
                );


                button.classList.add(
                    "active-filter"
                );


                /* Get selected filter */

                currentFilter =
                    button.dataset.filter;


                /* Apply filter */

                applyFilter();

            }
        );

    }
);


/* =========================================
   ADD TASK BUTTON
   ========================================= */

addButton.addEventListener(
    "click",
    addTask
);


/* =========================================
   ENTER KEY
   ========================================= */

taskInput.addEventListener(
    "keypress",
    function (event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);