let bookmarks = [];

function isValidURL(url) {
  try {
    new URL(url); 
    return true;
  } catch (e) {
    return false;
  }
}

function addBookmark() {
  let name = document.getElementById("siteName").value.trim();
  let url = document.getElementById("siteURL").value.trim();

  if (name === "" || url === "") {
    alert("Please fill in both fields!");
    return;
  }

  if (!isValidURL(url)) {
    alert("Please enter a valid URL (must start with http or https)");
    return;
  }

  bookmarks.push({ name, url });
  displayBookmarks();

  document.getElementById("siteName").value = "";
  document.getElementById("siteURL").value = "";
}

function displayBookmarks() {
  let tbody = document.querySelector("#bookmarkTable tbody");
  tbody.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td><a href="${bookmark.url}" target="_blank">
          <button class="btn-visit">Visit</button></a>
        </td>
        <td><button class="btn-delete" onclick="deleteBookmark(${index})">Delete</button></td>
      </tr>
    `;
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  displayBookmarks();
}
