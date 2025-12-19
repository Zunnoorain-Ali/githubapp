let showUI = document.getElementById("showUI");

let searchButton = () => {
  let input = document.getElementById("inputField");


  let API_URL = `https://api.github.com/users/${input.value}`;

  fetch(API_URL)
    .then(res => res.json())
    .then(response => {

      if (response.message) {
        showUI.innerHTML = `
          <div class="alert alert-danger text-center col-md-6">
            User not found
          </div>`;
      } else {

        showUI.innerHTML += `
          <div class="col-md-4">
            <div class="card shadow-lg text-center h-100">

              <img src="${response.avatar_url}" class="card-img-top p-3 rounded-circle" alt="Avatar">

              <div class="card-body">
                <h5 class="card-title fw-bold">${response.name || response.login}</h5>
                <p class="text-muted mb-1">@${response.login}</p>
                <p class="mb-1"><strong>Bio:</strong> ${response.bio || "N/A"}</p>
                <p class="mb-1"><strong>Company:</strong> ${response.company || "N/A"}</p>
                <p class="mb-1"><strong>Repositories:</strong> ${response.public_repos}</p>

                <a href="${response.html_url}" target="_blank" class="btn btn-primary btn-sm w-100">
                  View GitHub Profile
                </a>
              </div>

            </div>
          </div>`;
      }
    })
    .catch(err => console.log(err));
};
