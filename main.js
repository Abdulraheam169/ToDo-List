let userInput = document.querySelector("input");
let add = document.querySelector(".plus");
let content = document.querySelector(".task-content");
let count = document.querySelector(".task-count span");
let completed = document.querySelector(".completed-tasks span");

window.onload = function () {
  userInput.focus();
  showTasks();
  checker();
};

add.onclick = addTask;

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    let msg = e.target.parentNode.children[1].innerText;
    window.localStorage.removeItem(
      `${e.target.parentNode.children[1].innerText.toUpperCase()}`,
    );
    e.target.parentNode.remove();
    createMessage();
    checker();
  }

  if (e.target.classList.contains("complete")) {
    let msg = e.target.parentNode.children[1].innerText;
    let taskSpan = e.target.parentNode.children[1];

    taskSpan.classList.toggle("finished");
    if (taskSpan.classList.contains("finished")) {
      e.target.innerText = "Uncomplete";
    } else {
      e.target.innerText = "Complete";
    }

    if (taskSpan.classList.contains("finished")) {
      window.localStorage.setItem(msg.toUpperCase(), "completed");
    } else {
      window.localStorage.setItem(msg.toUpperCase(), "uncompleted");
    }

    checker();
  }
});

function showTasks() {
  content.innerHTML = "";

  if (window.localStorage.length > 0) {
    for (let i = 0; i < localStorage.length; i++) {
      let taskKey = localStorage.key(i);
      let taskVal = localStorage.getItem(localStorage.key(i));

      let task = document.createElement("div");
      task.classList.add("task-box");

      let cont = document.createElement("span");
      cont.innerHTML = taskKey.toUpperCase();
      cont.classList.add("task-cont");

      let del = document.createElement("button");
      del.classList.add("delete");
      del.innerText = "Delete";

      let comp = document.createElement("button");
      comp.classList.add("complete");
      if (taskVal.toLowerCase() === "completed") {
        cont.classList.add("finished");
        comp.innerText = "Uncomplete";
      } else {
        comp.innerText = "Complete";
      }

      task.appendChild(cont);
      task.appendChild(del);
      task.prepend(comp);
      content.appendChild(task);
    }
  }

  createMessage();
  checker();
}

function addTask() {
  if (userInput.value.trim().length > 0) {
    for (let i = 0; i < document.querySelectorAll(".task-cont").length; i++) {
      if (
        userInput.value.toUpperCase().trim() ==
        document.querySelectorAll(".task-cont")[i].innerText
      ) {
        let p = document.createElement("p");
        p.classList.add("p");
        p.innerText = "This Task Already Exists";
        document.body.appendChild(p);
        setTimeout(() => {
          p.remove();
        }, 2000);
        return false;
      }
    }
    console.log(userInput.value);
    let task = document.createElement("div");
    task.classList.add("task-box");

    let cont = document.createElement("span");
    cont.innerHTML = userInput.value.trim().toUpperCase();
    cont.classList.add("task-cont");

    let del = document.createElement("button");
    del.classList.add("delete");
    del.innerText = "Delete";

    let comp = document.createElement("button");
    comp.classList.add("complete");
    comp.innerText = "Complete";

    task.appendChild(cont);
    task.appendChild(del);
    task.prepend(comp);
    content.appendChild(task);

    window.localStorage.setItem(
      userInput.value.trim().toUpperCase(),
      "uncompleted",
    );
    userInput.value = "";

    createMessage();
    checker();
  } else {
    let p = document.createElement("p");
    p.classList.add("p");
    p.innerText = "Task Field Can't Be Empty";
    document.body.appendChild(p);
    setTimeout(() => {
      p.remove();
    }, 2000);
  }
  userInput.focus();
}

function createMessage() {
  if (document.querySelector(".message")) {
    document.querySelector(".message").remove();
  }

  if (!document.querySelector(".task-box")) {
    let message = document.createElement("span");
    message.classList.add("message");
    message.innerText = "No Tasks Found";
    content.appendChild(message);
  }
}

function checker() {
  if (document.querySelector(".task-box")) {
    count.innerText = document.querySelectorAll(".task-box").length;
    completed.innerText = document.querySelectorAll(".finished").length;
  } else {
    count.innerText = "0";
    completed.innerText = "0";
  }
}
