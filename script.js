function throttle(fn, delay) {
    let isThr = false;

    return function (...args) {
        if (!isThr) {
            fn.apply(this, args);
            isThr = true;

            setTimeout(() => {
                isThr = false;
            }, delay);
        }
    };
}

document.querySelector('.center').addEventListener('mousemove', throttle((details) => {
    let div = document.createElement("div");
    div.classList.add("imagediv");
    div.style.left = details.clientX + "px";
    div.style.top = details.clientY + "px";
    let img = document.createElement("img");
    img.setAttribute("src", "https://images.unsplash.com/photo-1593696954577-ab3d39317b97?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D");
    div.appendChild(img);
    document.body.appendChild(div); 
    setTimeout(() => {
        div.remove();
    }, 1000)
}, 400));