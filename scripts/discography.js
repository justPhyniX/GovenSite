async function updateDiscography(artist) {
    const latestLoading = document.getElementById(`${artist}-latest-loading`);
    const latesterror = document.getElementById(`${artist}-latest-failed`);
    const latestContent = document.getElementById(`${artist}-latest-content`);

    const listLoading = document.getElementById(`${artist}-list-loading`);
    const listError = document.getElementById(`${artist}-list-failed`);
    const listContent = document.getElementById(`${artist}-list-content`);
    
    try {
        latestLoading.hidden = false;
        latesterror.hidden = true;
        latestContent.hidden = true;
    
        listLoading.hidden = false;
        listError.hidden = true;
        listContent.hidden = true;

        const discography = await getDiscography(artist);

        const cover = discography[0].images[1].url;
        const name = discography[0].name;
        const artistName = discography[0].artists[0].name;
        const releaseDate = discography[0].release_date.slice(0, 4);
        const type = discography[0].album_type;
        const link = discography[0].external_urls.spotify;
    
        document.getElementById(`${artist}-cover`).src = cover;
        document.getElementById(`${artist}-metadata-name`).textContent = name;
        document.getElementById(`${artist}-metadata-artist`).textContent =  artistName;
        document.getElementById(`${artist}-metadata-date`).textContent = `released ${releaseDate}`;
        document.getElementById(`${artist}-metadata-type`).textContent = type;
        document.getElementById(`${artist}-link`).href = link;

        latestLoading.hidden = true;
        latesterror.hidden = true;
        latestContent.hidden = false;

        const listContainer = document.getElementById(`${artist}-discography-items`);
        const listDiscography = discography.slice(1, 11);
        
        listDiscography.forEach((album, index) => {
            const item = document.createElement("a");
            item.className = "list-item courier-new";
            item.href = album.external_urls.spotify;
            
            const number = document.createElement("p");
            number.textContent = String(index + 1).padStart(2, "0");

            const title = document.createElement("p");
            title.textContent = album.name;
            title.style.borderLeft = "1px rgba(0, 0, 0, 0.5) solid";

            const type = document.createElement("p");
            type.textContent = album.album_type;
            type.style.borderLeft = "1px rgba(0, 0, 0, 0.5) solid";

            const year = document.createElement("p");
            year.textContent = album.release_date.slice(0,4);
            year.style.borderLeft = "1px rgba(0, 0, 0, 0.5) solid";
            
            item.append(number, title, type, year);
            listContainer.append(item);
        });

        const listFooter = document.getElementById(`${artist}-list-footer`);
        
        const footerDiv1 = document.createElement("div");
        footerDiv1.textContent = listDiscography.length === 1
            ? `${listDiscography.length} Item`
            : `${listDiscography.length} Items`;
        footerDiv1.className = "lowered";

        const footerDiv2 = document.createElement("div");
        footerDiv2.textContent = "560 x 120";
        footerDiv2.className = "lowered";

        const footerDiv3 = document.createElement("div");
        footerDiv3.textContent = "UTF-8";
        footerDiv3.className = "lowered";

        listFooter.append(footerDiv1, footerDiv2, footerDiv3);

        listError.hidden = true;
        listContent.hidden = false;
    } catch (ex) {
        console.error(`Error fetching ${artist} discography:`, ex);

        latesterror.hidden = false;
        latestContent.hidden = true;
        
        listError.hidden = false;
        listContent.hidden = true;
    }
    finally {
        latestLoading.hidden = true;
        listLoading.hidden = true;
    }
}

updateDiscography('Blemis');
updateDiscography('PhyniX');