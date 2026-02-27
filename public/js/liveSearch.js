const searchInput = document.getElementById("liveSearch");
const listingContainer = document.getElementById("listingContainer");

let debounceTimer;

if (searchInput && listingContainer) {
  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(async () => {
      const query = searchInput.value.trim();

      try {
        const res = await fetch(`/listings/search?q=${query}`);
        const listings = await res.json();

        listingContainer.innerHTML = "";

        if (listings.length === 0) {
          listingContainer.innerHTML = "<p>No listings found</p>";
          return;
        }

        listings.forEach(listing => {
          listingContainer.innerHTML += `
            <div class="col">
                <a href="/listings/${listing._id}/" class="listing-link">
                <div class="card listing-card">
                    <img 
                    src="${listing.image.url}" 
                    class="card-img-top" 
                    style="height: 20rem;" 
                    alt="listing_image"
                    />
                    <div class="card-img-overlay">${listing.title}</div>
                    <div class="card-body">
                    <p class="card-text">
                        <b>${listing.title}</b><br/>
                        &#8377;
                        ${listing.price ? listing.price.toLocaleString("en-IN") : "N/A"} / night
                        <i class="tax-info"> &nbsp; &nbsp; +18% GST</i>
                    </p>
                    </div>
                </div>
                </a>
            </div>
            `;
        });
      } catch (err) {
        console.error("Live search error:", err);
      }
    }, 300); // debounce
  });
}