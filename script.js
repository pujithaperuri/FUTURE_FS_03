function scrollToCollections() {

    document
    .getElementById("collections")
    .scrollIntoView({
        behavior: "smooth"
    });

}

document
.getElementById("contactForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    alert(
        "Thank you for contacting Velvet Vogue Boutique!"
    );

    this.reset();

});
const subscribeBtn = document.querySelector(".newsletter button");

if(subscribeBtn){
    subscribeBtn.addEventListener("click", () => {
        alert("Thank you for subscribing!");
    });
}