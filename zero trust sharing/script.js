let files = [];

let currentUser = "";


// LOGIN

function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (username === "admin" && password === "1234") {

        currentUser = username;

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        document.getElementById("currentUser").textContent = username;

        addActivity("User login verified successfully.");

    } else {

        message.textContent = "❌ Invalid username or password.";

    }
}


// LOGOUT

function logout() {

    addActivity("User logged out.");

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    currentUser = "";
}


// UPLOAD FILE

function uploadFile() {

    const fileInput = document.getElementById("fileInput");
    const permission = document.getElementById("permission").value;
    const message = document.getElementById("uploadMessage");

    if (fileInput.files.length === 0) {

        message.textContent = "❌ Please select a file.";
        message.style.color = "red";

        return;
    }

    const file = fileInput.files[0];

    const fileObject = {

        id: Date.now(),

        name: file.name,

        permission: permission,

        owner: currentUser,

        size: file.size,

        type: file.type

    };

    files.push(fileObject);

    displayFiles();

    message.textContent = "✅ File uploaded successfully.";
    message.style.color = "green";

    addActivity(
        `File "${file.name}" uploaded. Access: ${permission}.`
    );

    fileInput.value = "";
}


// DISPLAY FILES

function displayFiles() {

    const table = document.getElementById("fileTable");

    table.innerHTML = "";

    files.forEach(file => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>📄 ${file.name}</td>

            <td>
                ${file.permission === "private"
                    ? "🔒 Private"
                    : "🌐 Shared"}
            </td>

            <td>${file.owner}</td>

            <td>🛡️ Verified</td>

            <td>

                <button
                    class="download"
                    onclick="accessFile(${file.id})">
                    Access
                </button>

                <button
                    class="delete"
                    onclick="deleteFile(${file.id})">
                    Delete
                </button>

            </td>

        `;

        table.appendChild(row);

    });

    document.getElementById("fileCount").textContent = files.length;
}


// ZERO TRUST ACCESS CHECK

function accessFile(id) {

    const file = files.find(f => f.id === id);

    if (!file) {

        alert("File not found.");
        return;

    }


    // Zero Trust verification

    if (currentUser === "") {

        alert("❌ Access denied. User authentication required.");

        addActivity(
            `Unauthorized access attempt for "${file.name}".`
        );

        return;
    }


    if (
        file.permission === "private" &&
        file.owner !== currentUser
    ) {

        alert("❌ Access denied. You are not the file owner.");

        addActivity(
            `Access denied for "${file.name}".`
        );

        return;
    }


    alert(
        `✅ Access Granted!\n\nFile: ${file.name}\nSecurity: Verified`
    );

    addActivity(
        `Access granted for "${file.name}".`
    );

}


// DELETE FILE

function deleteFile(id) {

    const file = files.find(f => f.id === id);

    if (!file) {
        return;
    }


    if (file.owner !== currentUser) {

        alert("❌ Only the file owner can delete this file.");

        addActivity(
            `Delete request denied for "${file.name}".`
        );

        return;

    }


    files = files.filter(f => f.id !== id);

    displayFiles();

    addActivity(
        `File "${file.name}" deleted.`
    );

}


// ACTIVITY LOG

function addActivity(message) {

    const log = document.getElementById("activityLog");

    if (!log) {
        return;
    }

    const item = document.createElement("li");

    const time = new Date().toLocaleTimeString();

    item.textContent = `🕒 ${time} - ${message}`;

    log.prepend(item);

}