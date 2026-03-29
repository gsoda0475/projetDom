const form = document.getElementById('noteForm');
const tableBody = document.getElementById('resultatTable');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    //recupérer les valeurs du formulaire a partir de leur id

    const matiere = document.getElementById('matiere').value;
    const devoir = parseFloat(document.getElementById('devoir').value);
    const examen = parseFloat(document.getElementById('examen').value);

    //calculer la moyenne 
    

    const moyenne = (devoir * 0.4) + (examen * 0.6);
 
    //determiner la mention 
    let mention ='';
    if (moyenne  >=16) {
        mention = 'tres bien';
    }else if (moyenne >=14) {
        mention ='bien';
    }else if (moyenne >=12) {
        mention = 'assez bien';
    }else if (moyenne >=10) {
        mention = 'passable';
    }else {
        mention = 'insuffisant';
    }

    //ajouter une nouvelle ligne au tableau avec les resultats
    const newRow = tableBody.insertRow();
    newRow.insertCell(0).textContent = matiere;
    newRow.insertCell(1).textContent = devoir;
    newRow.insertCell(2).textContent = examen;
    newRow.insertCell(3).textContent = moyenne.toFixed(2);
    newRow.insertCell(4).textContent=mention;
    tableBody.appendChild(newRow);

    //reset le formulaire pour la prochaine saisie
    form.reset();
}) 

