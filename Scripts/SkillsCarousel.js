function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}


let carousel = document.querySelector("#carousel > div");
let template = carousel.querySelector(".template");

var skills = new Map();
skills.set("Python", "Images/SkillsCarousel/Python.png");
skills.set("Numpy", "Images/SkillsCarousel/Numpy.png");
skills.set("TKinter", "Images/SkillsCarousel/TKinter.png");
skills.set("Pygame", "Images/SkillsCarousel/Pygame.png");
skills.set("PyTorch", "Images/SkillsCarousel/PyTorch.png");
skills.set("C", "Images/SkillsCarousel/C.png");
skills.set("HTML", "Images/SkillsCarousel/HTML.png");
skills.set("CSS", "Images/SkillsCarousel/CSS.png");
skills.set("JS", "Images/SkillsCarousel/JS.png");
skills.set("SQL", "Images/SkillsCarousel/SQL.png");
skills.set("SQLite", "Images/SkillsCarousel/SQLite.png");
skills.set("Proteus", null);
skills.set("Kicad", "Images/SkillsCarousel/Kicad.png");
skills.set("Cadence", "Images/SkillsCarousel/Cadence.png");
skills.set("PCB Conception", "Images/SkillsCarousel/PCBDesign.png");
skills.set("PCB Fab.", "Images/SkillsCarousel/PCBFab.png");
skills.set("PCB Maintenance", "Images/SkillsCarousel/PCBReliability.png");
skills.set("PCB CEM", "Images/SkillsCarousel/PCBCEM.png");
skills.set("STMCubeMX", "Images/SkillsCarousel/STMCube.png");
skills.set("STMCubeProg", "Images/SkillsCarousel/STMCube.png");
skills.set("Impression 3D", "Images/SkillsCarousel/3dPrinting.png");
skills.set("SolidWorks", "Images/SkillsCarousel/SolidWorks.png");
skills.set("OnShape", "Images/SkillsCarousel/OnShape.png");

var skillNames = skills.keys().toArray();

for (var l = 0; l < 7; l++){
    var div = document.createElement("div");

    var carouselLine = document.createElement("div");
    carouselLine.classList.add("carouselLine");
    carousel.appendChild(div);
    div.appendChild(carouselLine);

    shuffle(skillNames);
    for (var i = 0; i < 2; i++){
        for (var skillName of skillNames) {
            var node = carouselLine.appendChild(template.cloneNode(true));
            node.classList.remove("template");
            var label = node.querySelector("p");
            var img = node.querySelector("img");
            label.innerHTML = skillName;
            if (skills.get(skillName) == null){
                img.remove();
            } else {
                img.src = skills.get(skillName);
            }
        }
    }
    if (l%2 == 1){
        carouselLine.style["animation-direction"] = "reverse";
    }
}

template.remove();