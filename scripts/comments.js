const form = document.querySelector(".form-section");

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

        updateCommentSection();
    }
    catch (ex) {
        console.error("Error posting comment:", ex);
    }
})

async function updateCommentSection() {
    try {
        const comments = await getComments();
    
        const commentSection = document.getElementById("comment-section");
    
        comments.forEach(comment => {
            const item = document.createElement("div");
            item.className = "comment";
    
            const commentTitle = document.createElement("div");
            commentTitle.className = "comment-title tahoma";
    
            const name = document.createElement("div");
            name.textContent = comment.name;
            name.style.fontWeight = "bold"
    
            const postDate = document.createElement("div");
            postDate.textContent =new Date(`${comment.createdAt}T00:00:00Z`)
                .toLocaleDateString("en-GB");
            postDate.style.color = "rgba(0, 0, 0, 0.5)";
            postDate.style.fontSize = "small";
    
            const id = document.createElement("div");
            id.textContent = `#${comment.id}`;
            id.style.color = "rgba(0, 0, 0, 0.5)";
            id.style.fontSize = "small";
    
            commentTitle.append(name, postDate, id);
    
            const commentContent = document.createElement("div");
            commentContent.textContent = comment.comment;
            commentContent.className = "courier-new";
    
            item.append(commentTitle, commentContent);
            commentSection.append(item);
        });
    } catch (ex) {
        console.error("Error updating comments:", ex);
    }
}

updateCommentSection();