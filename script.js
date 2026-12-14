const lightbox = document.getElementById("certificateLightbox");
const openButtons = [document.getElementById("openCertificate"), document.getElementById("openCertificateImage")];
const closeButton = document.getElementById("closeCertificate");
function openCertificate(){ lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeCertificate(){ lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
openButtons.forEach(button => button.addEventListener("click", openCertificate));
closeButton.addEventListener("click", closeCertificate);
lightbox.addEventListener("click", event => { if(event.target === lightbox) closeCertificate(); });
document.addEventListener("keydown", event => { if(event.key === "Escape") closeCertificate(); });
