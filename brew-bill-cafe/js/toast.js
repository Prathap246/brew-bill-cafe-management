function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.innerText = message;

    toast.className = "";

    toast.classList.add("show");

    if(type === "error"){

        toast.classList.add("error");
    }

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);
}