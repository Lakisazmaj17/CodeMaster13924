const courses = [
    {
        title: "Web Dizajn",
        description: "",
        image: "images/web.jpg"
    },
    {
        title: "Python Programiranje",
        description: "",
        image: "images/python.jpg"
    },
    {
        title: "Cyber Security",
        description: "",
        image: "images/security.jpg"
    },
    {
        title: "Java Programiranje",
        description: "",
        image: "images/java.jpg"
    },
    {
        title: "UI/UX Dizajn",
        description: "",
        image: "images/uiux.jpg"
    },
    {
        title: "Data Science",
        description: "",
        image: "images/datascience.png"
    }
];

const container = document.getElementById("courses-container2");

courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card2");

    card.innerHTML = `
        <img src="${course.image}" alt="${course.title}">
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <a href="prijava.html" class="btn">Prijavi se</a>
    `;

    container.appendChild(card);
});


const coursesDetails = [
    {
        title: "Web Dizajn",
        description: "Nauči da praviš moderne, responsivne i vizuelno privlačne web sajtove koristeći HTML, CSS i JavaScript. Fokus je na praktičnim projektima i portfolio primerima.",
        price: "16.000 RSD"
    },
    {
        title: "Python Programiranje",
        description: "Od osnova do naprednog Pythona. Nauči programiranje kroz automatizaciju zadataka, rad sa bazama podataka i kreiranje praktičnih projekata.",
        price: "18.000 RSD"
    },
    {
        title: "Cyber Security",
        description: "Upoznaj se sa osnovama mrežne sigurnosti, zaštite podataka i etičkog hakovanja. Praktični primeri napada i odbrane.",
        price: "22.000 RSD"
    },
    {
        title: "Java Programiranje",
        description: "Objektno orijentisano programiranje u Javi kroz praktične mini projekte. Nauči rad sa klasama, nasleđivanje, interfejse i kolekcije.",
        price: "20.000 RSD"
    },
    {
        title: "UI/UX Dizajn",
        description: "Kreiraj interfejse koji su jednostavni, intuitivni i vizuelno privlačni. Nauči prototipovanje, wireframe i testiranje korisničkog iskustva.",
        price: "18.000 RSD"
    },
    {
        title: "Data Science",
        description: "Analiza podataka, statistika i Python za obradu velikih datasetova. Nauči vizualizaciju podataka i osnove mašinskog učenja kroz praktične primere.",
        price: "26.000 RSD"
    }
];

const detailsContainer = document.getElementById("courses-details-container");

coursesDetails.forEach(course => {
    const detailCard = document.createElement("div");
    detailCard.classList.add("course-detail-card");

    detailCard.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <p class="price">Cena: ${course.price}</p>
    `;

    detailsContainer.appendChild(detailCard);
});