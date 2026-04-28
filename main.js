let activeElement =null;
let isDarkMode = true; 
let rmactiveElement =null;
function changecolor(element){
    filtercolor(element);

    if(activeElement === element)
    {
        if(isDarkMode){
            element.style.backgroundColor = "#334155";
            element.style.color = "#f8fafc";
            element.style.border = "1px solid hsl(226, 11%, 37%)";
        } else {
            element.style.backgroundColor = "#f1f5f9";
            element.style.color = "#475569";
            element.style.border = "#e2e8f0";
        }

        activeElement = null;
        return;
    }

    if(activeElement){
        if(isDarkMode){
            activeElement.style.backgroundColor = "#334155";
            activeElement.style.color = "#f8fafc";
            activeElement.style.border = "";
        } else {
            activeElement.style.backgroundColor = "#f1f5f9";
            activeElement.style.color = "#475569";
            activeElement.style.border = "";
        }
    }

    element.style.backgroundColor ="hsl(3, 71%, 56%)";
    element.style.border= "1px solid white";
    element.style.color= "black";

    activeElement = element;
}
function removebtn(element){
    const card = element.closest('.card');
    rmbtn(card);
    if(rmactiveElement === element)
    {
        if(isDarkMode){
            element.style.backgroundColor = "#334155";
            element.style.color = "#f8fafc";
            element.style.border = "1px solid hsl(226, 11%, 37%)";
        } else {
            element.style.backgroundColor = "#f1f5f9";
            element.style.color = "#475569";
            element.style.border = "1px solid #e2e8f0";
        }
    

    rmactiveElement=null;
    return;
    }
}

function rmbtn(card){
    
    card.style.display = "none";

}


function mode(element) {
    const body = document.body;
    const cards = document.querySelectorAll('.card');
    const headBar = document.querySelector('.head-bar');
    const titles = document.querySelectorAll('.text h3');
    const sidebarTitle = document.querySelector('.side-bar h1');
    const buttons = document.querySelectorAll('.btn');
    const removebutton = document.querySelectorAll('.btn2');
    const image =document.querySelector('.light-mode');
    const iconimage = image.querySelector('img');
    document.body.classList.toggle("light");
    if (isDarkMode) {
        body.style.backgroundColor = "hsl(217, 61%, 90%)"; 
        headBar.style.backgroundColor = "#ffffff";
        sidebarTitle.style.color = "#1e293b";
        image.style.backgroundColor = "hsl(0, 0%, 93%)";
        iconimage.src = "assets/images/icon-moon.svg";
        

        cards.forEach(card => {
            card.style.backgroundColor = "#ffffff";
            card.style.borderColor = "#e2e8f0";
        });

        titles.forEach(h3 => {
            h3.style.color = "#1e293b";
        });

        buttons.forEach(btn => {
            btn.style.backgroundColor = "#f1f5f9";
            btn.style.color = "#475569";
            // btn.style.borderColor = "#e2e8f0";

        });
        
        removebutton.forEach(btn => {
            btn.style.backgroundColor = "#f1f5f9";
            btn.style.color = "#475569";
            // btn.style.borderColor = "#e2e8f0";
        });
        isDarkMode = false;
    } else {
        body.style.backgroundColor = "#0f172a";
        headBar.style.backgroundColor = "#1e293b";
        sidebarTitle.style.color = "#f1f5f9";
        image.style.backgroundColor = "#475569"
        iconimage.src = "assets/images/icon-sun.svg";
        

        cards.forEach(card => {
            card.style.backgroundColor = "#1a1d23";
            card.style.borderColor = "#2d3139";
        });

        titles.forEach(h3 => {
            h3.style.color = "#ffffff";
        });

        buttons.forEach(btn => {
            btn.style.backgroundColor = "#334155";
            btn.style.color = "#f8fafc";
            // btn.style.borderColor = "hsl(226, 11%, 37%)";
        });

        removebutton.forEach(btn => {
            btn.style.backgroundColor = "#334155";
            btn.style.color = "#f8fafc";
            btn.style.borderColor = "hsl(226, 11%, 37%)";
        });

        isDarkMode = true;
    }
}
function filtercolor(element) {


    const cards = document.querySelectorAll(".card");

    
    const id = element.id;

    cards.forEach(card => {
        const checkbox = card.querySelector("input");

        if (id === "all-btn") {
            card.style.display = "block";
        }

        else if (id === "enabled-btn") {
            if (checkbox.checked) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        }

        else if (id === "disabled-btn") {
            if (!checkbox.checked) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        }
    });

}