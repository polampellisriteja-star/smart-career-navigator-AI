async function getProfile() {

    const username =
    document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter a GitHub username");
        return;
    }

    try {

        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        let score =
            (data.followers * 2) +
            (data.public_repos * 5);

        if (score > 100) {
            score = 100;
        }

        document.getElementById("profileCard").innerHTML = `

        <div class="profile-card">

            <img src="${data.avatar_url}" alt="Profile Image">

            <h2>${data.name || data.login}</h2>

            <p>${data.bio || "No bio available"}</p>

            <div class="stats">

                <div>
                    <h3>${data.followers}</h3>
                    <p>Followers</p>
                </div>

                <div>
                    <h3>${data.following}</h3>
                    <p>Following</p>
                </div>

                <div>
                    <h3>${data.public_repos}</h3>
                    <p>Repositories</p>
                </div>

            </div>

            <br>

            <h3>GitHub Score: ${score}/100</h3>

            <br>

            <a href="${data.html_url}"
               target="_blank">

               Visit GitHub Profile

            </a>

        </div>

        `;

    } catch (error) {

        document.getElementById("profileCard").innerHTML = `
            <div class="profile-card">
                <h2>User Not Found ❌</h2>
            </div>
        `;
    }
}