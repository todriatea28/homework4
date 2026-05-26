/**
 * The State Matrix - Frontend Code Challenge
 * Starter Boilerplate for Students
 * * Follow the TODO comments below to complete the assignment.
 * Remember to maintain Separation of Concerns, secure DOM manipulation, and immutability!
 */

// 1. Static array of user objects (IMMUTABLE - DO NOT MODIFY DIRECTLY)
const users = [
  { id: 1, name: "ალექსანდრე", status: "active" },
  { id: 2, name: "მარიამი", status: "inactive" },
  { id: 3, name: "გიორგი", status: "active" },
  { id: 4, name: "ნინო", status: "inactive" },
  { id: 5, name: "დავითი", status: "active" }
];

// TODO: 2. Get DOM references to the list container and filter buttons
const userList = document.getElementById("user-list"); 
const filterBtnAll = document.getElementById("btn-all"); 
const filterBtnActive = document.getElementById("btn-active"); 
const filterBtnInactive = document.getElementById("btn-inactive"); 

/**
 * TODO: 3. Implement the rendering function
 * This function is responsible ONLY for drawing the user list on the screen.
 * * Rules:
 * - It must clear the previous list contents entirely before rendering.
 * - It must loop through the provided dataset.
 * - It must use secure DOM methods (like document.createElement and textContent) to prevent XSS.
 * - Each user item should display the name and a visual status indicator ("active" or "inactive").
 * * @param {Array} data - The array of users to render
 */
function renderUsers(data) {
  userList.innerHTML = "";
  if (data.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "მომხმარებლები არ მოიძებნა";
    userList.appendChild(emptyLi);
    return;
  }
  data.forEach(user => {
    // 1. ვქმნით მთავარ <li> ელემენტს და ვაძლევთ HTML-ში არსებულ კლასს
    const li = document.createElement("li");
    li.className = "user-item";

    // 2. ვქმნით მომხმარებლის სახელის <span> ელემენტს
    const nameSpan = document.createElement("span");
    nameSpan.className = "user-name";
    nameSpan.textContent = user.name; 

    // 3. ვქმნით სტატუსის ბეიჯის <div> ელემენტს
    const statusDiv = document.createElement("div");
    // ვუწერთ კლასს სტატუსის მიხედვით: 'status-active' ან 'status-inactive'
    statusDiv.className = `status-badge status-${user.status}`;

    const statusDot = document.createElement("span");
    statusDot.className = "status-dot";

    // 5. ვქმნით ტექსტს სტატუსისთვის 
    const statusText = document.createTextNode(
      user.status.charAt(0).toUpperCase() + user.status.slice(1)
    );

    // ელემენტების ერთმანეთში ჩასმა სწორი იერარქიით:
    statusDiv.appendChild(statusDot);
    statusDiv.appendChild(statusText);

    li.appendChild(nameSpan);
    li.appendChild(statusDiv);

    userList.appendChild(li);
  });
}

/**
 * TODO: 4. Implement the filtering logic
 * * Rules:
 * - Do not mutate the original `users` array.
 * - Create a shallow copy/new array using modern array methods (like .filter()).
 * - Manage active button styles to show which filter is currently selected.
 * - Call `renderUsers()` with the filtered data.
 * * @param {string} filter - The filter type ('all', 'active', 'inactive')
 */
function handleFilterChange(filter) {
  let filteredUsers;
  
  if (filter === "active") {
    filteredUsers = users.filter(user => user.status === "active");
  } else if (filter === "inactive") {
    filteredUsers = users.filter(user => user.status === "inactive");
  } else {
    filteredUsers = users; 
  }
  filterBtnAll.classList.remove("active");
  filterBtnActive.classList.remove("active");
  filterBtnInactive.classList.remove("active");

  if (filter === "active") {
    filterBtnActive.classList.add("active");
  } else if (filter === "inactive") {
    filterBtnInactive.classList.add("active");
  } else {
    filterBtnAll.classList.add("active");
  }

  renderUsers(filteredUsers);
}

// TODO: 5. Attach click event listeners to each filter button
filterBtnAll.addEventListener("click", () => handleFilterChange("all"));
filterBtnActive.addEventListener("click", () => handleFilterChange("active"));
filterBtnInactive.addEventListener("click", () => handleFilterChange("inactive"));

// TODO: 6. Run the initial render to display all users when the page loads
renderUsers(users);