const STORAGE_KEY = "project-task-tracker-tasks";
const CONTRACTS_STORAGE_KEY = "project-task-tracker-contracts";
const ALLOWED_STATUSES = ["В плане", "В работе", "Готово"];
const tips = [
  "Разделяйте большую задачу на несколько маленьких шагов.",
  "Сначала выберите одну задачу и доведите её до конца.",
  "Проверяйте сроки задач в начале каждого рабочего дня."
];

let tipIndex = 0;

const form = document.querySelector("#task-form");
const errorMessage = document.querySelector("#form-error");
const contractForm = document.querySelector("#contract-form");
const contractFormError = document.querySelector("#contract-form-error");
const contractSelect = document.querySelector("#contract");
const contractsList = document.querySelector("#contracts-list");
const contractsEmptyState = document.querySelector("#contracts-empty-state");
const tasksList = document.querySelector("#tasks-list");
const emptyState = document.querySelector("#empty-state");
const tasksCount = document.querySelector("#tasks-count");
const projectSummaries = document.querySelector("#project-summaries");
const summariesEmptyState = document.querySelector("#summaries-empty-state");
const tipText = document.querySelector("#tip-text");
const nextTipButton = document.querySelector("#next-tip");
const titleInput = document.querySelector("#title");
const titleCharacterCount = document.querySelector("#title-character-count");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackSuccess = document.querySelector("#feedback-success");
const feedbackNameInput = feedbackForm.elements.namedItem("name");
const feedbackContactInput = feedbackForm.elements.namedItem("contact");
const feedbackPhoneInput = feedbackForm.elements.namedItem("phone");
const feedbackMessageInput = feedbackForm.elements.namedItem("message");
const feedbackNameError = document.querySelector("#feedback-name-error");
const feedbackContactError = document.querySelector("#feedback-contact-error");
const feedbackPhoneError = document.querySelector("#feedback-phone-error");
const feedbackMessageError = document.querySelector("#feedback-message-error");
const feedbackErrorByInput = new Map([
  [feedbackNameInput, feedbackNameError],
  [feedbackContactInput, feedbackContactError],
  [feedbackPhoneInput, feedbackPhoneError],
  [feedbackMessageInput, feedbackMessageError]
]);

let tasks = loadTasks();
let contracts = loadContracts();

function showGreeting() {
  tipIndex = Math.floor(Math.random() * tips.length);
  tipText.textContent = tips[tipIndex];
}

function updateTaskTitleCharacterCount() {
  titleCharacterCount.textContent = `${titleInput.value.length} / 300`;
}

// Форматирует введённые цифры телефона по маске +7 (xxx) xxx xx xx.
function formatFeedbackPhone() {
  const digits = feedbackPhoneInput.value.replace(/\D/g, "").slice(0, 11);

  if (!digits) {
    feedbackPhoneInput.value = "+";
    return;
  }

  let formattedPhone = `+${digits[0]}`;

  if (digits.length > 1) {
    formattedPhone += ` (${digits.slice(1, 4)}`;
  }

  if (digits.length >= 4) {
    formattedPhone += ")";
  }

  if (digits.length > 4) {
    formattedPhone += ` ${digits.slice(4, 7)}`;
  }

  if (digits.length > 7) {
    formattedPhone += ` ${digits.slice(7, 9)}`;
  }

  if (digits.length > 9) {
    formattedPhone += ` ${digits.slice(9, 11)}`;
  }

  feedbackPhoneInput.value = formattedPhone;
}

// Добавляет знак + при переходе в пустое поле телефона.
function addFeedbackPhonePrefix() {
  if (!feedbackPhoneInput.value) {
    feedbackPhoneInput.value = "+";
  }
}

// Очищает ошибку поля после его исправления.
function clearFeedbackFieldError(event) {
  const errorElement = feedbackErrorByInput.get(event.currentTarget);
  errorElement.textContent = "";
}

function showNextTip() {
  tipIndex = tipIndex + 1;

  if (tipIndex >= tips.length) {
    tipIndex = 0;
  }

  tipText.textContent = tips[tipIndex];
}

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks.filter(isValidStoredTask) : [];
  } catch (error) {
    return [];
  }
}

function isValidStoredTask(task) {
  return Boolean(
    task &&
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    task.title.trim() &&
    typeof task.project === "string" &&
    task.project.trim() &&
    typeof task.deadline === "string" &&
    isValidDateString(task.deadline) &&
    Number.isFinite(task.estimate) &&
    task.estimate > 0 &&
    task.estimate * 2 % 1 === 0 &&
    ALLOWED_STATUSES.includes(task.status) &&
    (task.contractId == null || typeof task.contractId === "string")
  );
}

function isValidDateString(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day;
}

function saveTasks(tasksToSave = tasks) {
  return saveToStorage(STORAGE_KEY, tasksToSave);
}

function loadContracts() {
  try {
    const savedContracts = JSON.parse(localStorage.getItem(CONTRACTS_STORAGE_KEY));
    return Array.isArray(savedContracts) ? savedContracts.filter(isValidStoredContract) : [];
  } catch (error) {
    return [];
  }
}

function isValidStoredContract(contract) {
  return Boolean(
    contract &&
    typeof contract.id === "string" &&
    typeof contract.name === "string" &&
    contract.name.trim() &&
    Number.isFinite(contract.limit) &&
    contract.limit > 0 &&
    contract.limit * 2 % 1 === 0
  );
}

function saveContracts(contractsToSave = contracts) {
  return saveToStorage(CONTRACTS_STORAGE_KEY, contractsToSave);
}

function saveToStorage(key, value) {
  try {
    const serializedValue = JSON.stringify(value);
    localStorage.setItem(key, serializedValue);
    return localStorage.getItem(key) === serializedValue;
  } catch (error) {
    return false;
  }
}

function formatDate(date) {
  const [year, month, day] = date.split("-");
  return `${day}.${month}.${year}`;
}

function formatEstimate(estimate) {
  return `${estimate.toLocaleString("ru-RU", { maximumFractionDigits: 1 })} ч`;
}

function getStatusClass(status) {
  if (status === "В работе") {
    return "status--progress";
  }

  if (status === "Готово") {
    return "status--done";
  }

  return "status--planned";
}

function getTasksWord(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return "задач";
  }

  if (lastDigit === 1) {
    return "задача";
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return "задачи";
  }

  return "задач";
}

function createMeta(label, value) {
  const container = document.createElement("div");
  const labelElement = document.createElement("span");
  const valueElement = document.createElement("span");

  container.className = "task__meta grid gap-1";
  labelElement.className = "task__meta-label text-sm text-on-surface-variant";
  valueElement.className = "task__meta-value text-sm font-bold";
  labelElement.textContent = label;
  valueElement.textContent = value;
  container.append(labelElement, valueElement);

  return container;
}

function createTaskElement(task) {
  const taskElement = document.createElement("article");
  const main = document.createElement("div");
  const title = document.createElement("h3");
  const project = document.createElement("span");
  const status = document.createElement("span");
  const deleteButton = document.createElement("button");
  const contract = contracts.find((item) => item.id === task.contractId);

  taskElement.className = "task grid grid-cols-1 items-center gap-3 rounded-card border border-outline/20 bg-surface p-4 shadow-card sm:grid-cols-2 sm:gap-5 sm:px-[22px] sm:py-5 lg:grid-cols-[minmax(190px,1.4fr)_repeat(3,minmax(95px,0.65fr))_auto_auto]";
  main.className = "task__main min-w-0 md:col-span-2 lg:col-span-1";
  title.className = "task__title mb-1 line-clamp-2 font-bold [overflow-wrap:anywhere] sm:line-clamp-none";
  project.className = "task__project text-sm text-on-surface-variant [overflow-wrap:anywhere]";
  status.className = `status ${getStatusClass(task.status)} justify-self-start rounded-pill bg-primary-container px-2.5 py-1.5 text-sm font-bold text-on-primary-container`;
  deleteButton.className = "task__delete min-h-11 w-full rounded-field border border-outline bg-surface px-3.5 py-2.5 font-bold text-on-surface-variant transition hover:bg-page-background sm:w-auto sm:justify-self-end";
  deleteButton.type = "button";

  title.textContent = task.title;
  project.textContent = task.project;
  status.textContent = task.status;
  deleteButton.textContent = "Удалить";
  deleteButton.setAttribute("aria-label", `Удалить задачу «${task.title}»`);
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  main.append(title, project);
  taskElement.append(
    main,
    createMeta("Срок", formatDate(task.deadline)),
    createMeta("Оценка", formatEstimate(task.estimate)),
    createMeta("Контракт", contract ? contract.name : "Без контракта"),
    status,
    deleteButton
  );

  return taskElement;
}

function getContractHours(contractId) {
  return tasks.reduce((total, task) => {
    return task.contractId === contractId ? total + task.estimate : total;
  }, 0);
}

function createContractElement(contract) {
  const contractElement = document.createElement("article");
  const title = document.createElement("h3");
  const metrics = document.createElement("dl");
  const taskHours = getContractHours(contract.id);
  const remainingHours = contract.limit - taskHours;

  contractElement.className = "contract rounded-card border border-outline/20 bg-surface p-5 shadow-card";
  title.className = "contract__title mb-4 text-[17px] font-bold [overflow-wrap:anywhere]";
  metrics.className = "contract__metrics grid grid-cols-3 gap-x-5 gap-y-3";
  title.textContent = contract.name;
  metrics.append(
    createSummaryMetric("Лимит", formatEstimate(contract.limit)),
    createSummaryMetric("В задачах", formatEstimate(taskHours)),
    createSummaryMetric(
      remainingHours >= 0 ? "Осталось" : "Превышение",
      formatEstimate(Math.abs(remainingHours))
    )
  );
  contractElement.append(title, metrics);

  return contractElement;
}

function renderContractOptions() {
  const selectedContractId = contractSelect.value;
  const emptyOption = document.createElement("option");

  emptyOption.value = "";
  emptyOption.textContent = "Без контракта";
  contractSelect.replaceChildren(emptyOption);

  contracts.forEach((contract) => {
    const option = document.createElement("option");
    option.value = contract.id;
    option.textContent = contract.name;
    contractSelect.append(option);
  });

  if (contracts.some((contract) => contract.id === selectedContractId)) {
    contractSelect.value = selectedContractId;
  }
}

function renderContracts() {
  contractsList.replaceChildren(...contracts.map(createContractElement));
  contractsEmptyState.hidden = contracts.length > 0;
  renderContractOptions();
}

function deleteTask(taskId) {
  const nextTasks = tasks.filter((task) => task.id !== taskId);

  if (!saveTasks(nextTasks)) {
    errorMessage.textContent = "Не удалось сохранить изменения. Проверьте доступ к хранилищу браузера.";
    return;
  }

  tasks = nextTasks;
  renderTasks();
}

function getProjectSummaries() {
  const summaries = new Map();

  tasks.forEach((task) => {
    const summary = summaries.get(task.project) || {
      project: task.project,
      tasksCount: 0,
      totalHours: 0,
      doneHours: 0,
      remainingHours: 0
    };

    summary.tasksCount += 1;
    summary.totalHours += task.estimate;

    if (task.status === "Готово") {
      summary.doneHours += task.estimate;
    } else {
      summary.remainingHours += task.estimate;
    }

    summaries.set(task.project, summary);
  });

  return [...summaries.values()];
}

function createSummaryMetric(label, value) {
  const metric = document.createElement("div");
  const term = document.createElement("dt");
  const description = document.createElement("dd");

  metric.className = "summary__metric grid gap-1";
  term.className = "summary__label text-sm text-on-surface-variant";
  description.className = "summary__value m-0 font-bold";
  term.textContent = label;
  description.textContent = value;
  metric.append(term, description);

  return metric;
}

function createProjectSummaryElement(summary) {
  const summaryElement = document.createElement("article");
  const title = document.createElement("h3");
  const metrics = document.createElement("dl");

  summaryElement.className = "summary rounded-card border border-outline/20 bg-surface p-5 shadow-card";
  title.className = "summary__title mb-4 text-[17px] font-bold [overflow-wrap:anywhere]";
  metrics.className = "summary__metrics grid grid-cols-2 gap-x-5 gap-y-3";
  title.textContent = summary.project;
  metrics.append(
    createSummaryMetric("Задачи", `${summary.tasksCount} ${getTasksWord(summary.tasksCount)}`),
    createSummaryMetric("Всего", formatEstimate(summary.totalHours)),
    createSummaryMetric("Готово", formatEstimate(summary.doneHours)),
    createSummaryMetric("Осталось", formatEstimate(summary.remainingHours))
  );
  summaryElement.append(title, metrics);

  return summaryElement;
}

function renderProjectSummaries() {
  const summaries = getProjectSummaries();

  projectSummaries.replaceChildren(...summaries.map(createProjectSummaryElement));
  summariesEmptyState.hidden = summaries.length > 0;
}

function renderTasks() {
  tasksList.replaceChildren(...tasks.map(createTaskElement));
  emptyState.hidden = tasks.length > 0;
  tasksCount.textContent = `${tasks.length} ${getTasksWord(tasks.length)}`;
  renderContracts();
  renderProjectSummaries();
}

function validateContract(contract) {
  if (!contract.name) {
    return "Введите название контракта.";
  }

  if (!Number.isFinite(contract.limit) || contract.limit <= 0 || contract.limit * 2 % 1 !== 0) {
    return "Лимит должен быть больше 0 и указан с шагом 0,5 часа.";
  }

  return "";
}

function validateTask(task) {
  if (!task.title || !task.project || !isValidDateString(task.deadline)) {
    return "Заполните все поля.";
  }

  if (!Number.isFinite(task.estimate) || task.estimate <= 0 || task.estimate * 2 % 1 !== 0) {
    return "Оценка должна быть больше 0 и указана с шагом 0,5 часа.";
  }

  if (!ALLOWED_STATUSES.includes(task.status)) {
    return "Выберите допустимый статус задачи.";
  }

  if (task.contractId && !contracts.some((contract) => contract.id === task.contractId)) {
    return "Выберите существующий контракт.";
  }

  return "";
}

nextTipButton.addEventListener("click", showNextTip);
titleInput.addEventListener("input", updateTaskTitleCharacterCount);
feedbackPhoneInput.addEventListener("focus", addFeedbackPhonePrefix);
feedbackPhoneInput.addEventListener("input", formatFeedbackPhone);
feedbackNameInput.addEventListener("input", clearFeedbackFieldError);
feedbackContactInput.addEventListener("input", clearFeedbackFieldError);
feedbackPhoneInput.addEventListener("input", clearFeedbackFieldError);
feedbackMessageInput.addEventListener("input", clearFeedbackFieldError);

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  feedbackSuccess.textContent = "";

  const name = feedbackNameInput.value.trim();
  const contact = feedbackContactInput.value.trim();
  const phone = feedbackPhoneInput.value.trim();
  const message = feedbackMessageInput.value.trim();
  let hasErrors = false;

  feedbackNameError.textContent = "";
  feedbackContactError.textContent = "";
  feedbackPhoneError.textContent = "";
  feedbackMessageError.textContent = "";

  if (!name) {
    feedbackNameError.textContent = "Имя и фамилия обязательны.";
    hasErrors = true;
  } else if (name.length < 2) {
    feedbackNameError.textContent = "Имя должно быть не короче 2 букв";
    hasErrors = true;
  } else if (name.length > 100) {
    feedbackNameError.textContent = "Имя не должно превышать 100 символов.";
    hasErrors = true;
  } else if (!/^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(name)) {
    feedbackNameError.textContent = "В имени разрешены только буквы, пробел и дефис.";
    hasErrors = true;
  }

  if (!contact) {
    feedbackContactError.textContent = "Введите email.";
    hasErrors = true;
  } else if (/\s/.test(contact)) {
    feedbackContactError.textContent = "Email не должен содержать пробелы.";
    hasErrors = true;
  } else if (!contact.includes("@")) {
    feedbackContactError.textContent = "Email должен содержать символ @.";
    hasErrors = true;
  } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(contact)) {
    feedbackContactError.textContent = "Введите домен после символа @.";
    hasErrors = true;
  } else if (contact.length > 254) {
    feedbackContactError.textContent = "Email не должен превышать 254 символа.";
    hasErrors = true;
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (!phoneDigits) {
    feedbackPhoneError.textContent = "Введите номер телефона в формате +7 (xxx) xxx xx xx.";
    hasErrors = true;
  } else if (phoneDigits.length !== 11) {
    feedbackPhoneError.textContent = "Номер телефона должен содержать 11 цифр.";
    hasErrors = true;
  } else if (!/^\+7 \(\d{3}\) \d{3} \d{2} \d{2}$/.test(phone)) {
    feedbackPhoneError.textContent = "В номере телефона могут быть только цифры.";
    hasErrors = true;
  }

  if (!message) {
    feedbackMessageError.textContent = "Введите сообщение.";
    hasErrors = true;
  } else if (message.length > 300) {
    feedbackMessageError.textContent = "Сообщение не должно превышать 300 символов.";
    hasErrors = true;
  }

  if (hasErrors) {
    if (feedbackNameError.textContent) {
      feedbackNameInput.focus();
    } else if (feedbackContactError.textContent) {
      feedbackContactInput.focus();
    } else if (feedbackPhoneError.textContent) {
      feedbackPhoneInput.focus();
    } else {
      feedbackMessageInput.focus();
    }
    return;
  }

  feedbackForm.reset();
  feedbackSuccess.textContent = "Спасибо, сообщение получено";
});

contractForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contractForm);
  const contract = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: formData.get("name").trim(),
    limit: Number(formData.get("limit"))
  };
  const validationError = validateContract(contract);

  if (validationError) {
    contractFormError.textContent = validationError;
    return;
  }

  const nextContracts = [...contracts, contract];

  if (!saveContracts(nextContracts)) {
    contractFormError.textContent = "Не удалось сохранить контракт. Проверьте доступ к хранилищу браузера.";
    return;
  }

  contracts = nextContracts;
  renderContracts();
  contractForm.reset();
  contractFormError.textContent = "";
  document.querySelector("#contract-name").focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const task = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: formData.get("title").trim(),
    project: formData.get("project").trim(),
    deadline: formData.get("deadline"),
    estimate: Number(formData.get("estimate")),
    status: formData.get("status"),
    contractId: formData.get("contract") || null
  };
  const validationError = validateTask(task);

  if (validationError) {
    errorMessage.textContent = validationError;
    return;
  }

  const nextTasks = [...tasks, task];

  if (!saveTasks(nextTasks)) {
    errorMessage.textContent = "Не удалось сохранить задачу. Проверьте доступ к хранилищу браузера.";
    return;
  }

  tasks = nextTasks;
  renderTasks();
  form.reset();
  updateTaskTitleCharacterCount();
  errorMessage.textContent = "";
  document.querySelector("#title").focus();
});

showGreeting();
updateTaskTitleCharacterCount();
renderTasks();
