const searchButton = document.getElementById("searchButton");
const usernameInput = document.getElementById("usernameInput");
const themeButton = document.querySelector(".theme__button");
const containerContent = document.querySelector(".container__content");
const searchNotFound = document.getElementById("search-notfound");
const welcomeMessage = document.querySelector(".welcome-message__content");
const containerResult = document.getElementById("container-result");
const initTheme = () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
};

const toggleTheme = () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
};
themeButton.addEventListener("click", toggleTheme);
initTheme();

//lắng nghe sự kiện input usernameInput
usernameInput.addEventListener("input", (e) => {
  const username = e.target.value;
});
//searchButton onclick
searchButton.addEventListener("click", () => {
  debugger;
  const username = usernameInput.value.trim();
  if (username) {
    fetch(`https://api.github.com/users/${username}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        renderUser(data);
        welcomeMessage.style.display = "none";
      })
      .catch((error) => {
        searchNotFound.style.display = "block";
        welcomeMessage.style.display = "none";
        // containerContent.innerHTML = "";
        console.log("Error fetching GitHub user:", error);
      });
  }
});

const renderUser = (user) => {
  containerResult.innerHTML = `
    <div class="container__content__avatar">
        <img src="${user.avatar_url}" alt="avatar" />
    </div>
    <div class="container__content__info">
        <h2>${user.name}</h2>
        <p>${user.bio || ""}</p>  
        <ul>
            <li>Followers: ${user.followers}</li>
            <li>Following: ${user.following}</li>
            <li>Public repos: ${user.public_repos}</li>
        </ul>
        
    </div>
  `;
};
