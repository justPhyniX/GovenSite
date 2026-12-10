const form = document.querySelector(".form-wrap");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name  = data.get("Name").toString().trim();
    const comment = data.get("Comment").toString().trim();

    try {
        await postComment({ //check for better validation
            name: name,
            comment: comment
        })
        form.reset();

        // get comments after
    }
    catch (ex) {
        console.error("Error posting comment:", ex);
    }
})

// async function fetchComments() {

// }