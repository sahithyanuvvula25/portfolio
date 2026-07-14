
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});


const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});
function openMenu(){

    let sidebar=document.getElementById("sidebar");

    if(sidebar.style.width=="250px"){

        sidebar.style.width="0";

    }

    else{

        sidebar.style.width="250px";

    }

}