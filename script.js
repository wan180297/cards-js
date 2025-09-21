

async function dragonBallReq() {
    let req = await fetch("https://dragonball-api.com/api/characters");
    let response = await req.json();
    console.log(response);
    return response;
}

async function createElementsAddPerson() {
    let infoPerson = await dragonBallReq();
    
    let firsThree = infoPerson.items.slice(0, 4);

    let showPersonScreen = document.querySelectorAll(".card");
    
    firsThree.forEach((person, index) => {
        let char = showPersonScreen[index];

        char.querySelector(".image").src = person.image;
        char.querySelector(".name-person").innerHTML = person.name;
        char.querySelector(".power").innerHTML = person.race;
    });
}
createElementsAddPerson()
