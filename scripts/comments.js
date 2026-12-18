const form = document.getElementById("form-section");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    form.querySelector(".error-message")?.remove();

    const commentSection = document.getElementById("comment-section");
    const data = new FormData(form);
    const name  = String(data.get("Name") ?? "").trim() || "anon";
    const comment = data.get("Comment").toString().trim();

    const commentPostLoading = document.getElementById("comment-loading");
    
    try {
        commentPostLoading.hidden = false;

        await postComment({
            name: name,
            comment: comment
        })

        updateCommentSection(true);
        commentSection.scrollTo({ top: 0, behavior: "smooth" });
        form.reset();
    }
    catch (ex) {
        const errorMessage = document.createElement("div");
        errorMessage.textContent = ex.message;
        errorMessage.className = "error-message tahoma";

        form.append(errorMessage);
    }
    finally {
        commentPostLoading.hidden = true;
    }
})

async function updateCommentSection(commentPost = false) {
    const commentSectionLoading = document.getElementById("comment-section-loading");
    const commentSectionError = document.getElementById("comment-section-failed");
    const commentStatusMessage = document.getElementById("comment-status-message");

    try {
        if(commentPost) {
            commentStatusMessage.textContent = "Posting comment...";
        }

        commentSectionLoading.hidden = false;
        commentSectionError.hidden = true;

        const comments = await getComments();
    
        const commentSection = document.getElementById("comment-section");
        commentSection.replaceChildren();
    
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

        commentSectionError.hidden = false;
    }
    finally {
        commentSectionLoading.hidden = true;
    }
}

updateCommentSection();