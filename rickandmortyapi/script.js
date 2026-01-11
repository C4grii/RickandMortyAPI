async function getData() {
    
try {
        
const characterName = document.getElementById("user-input").value.trim();
        
if (!characterName) return;

const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${characterName}`);

if (!response.ok) {
            
throw new Error("Character not found");
        
}

const data = await response.json();
        
console.log(data);

        
if (data.results && data.results.length > 0) {
            
const char = data.results[0];

const img = document.getElementById("characterimg");
            
img.src = char.image;
            
img.style.display = "block";

document.getElementById("name").textContent = `Name: ${char.name}`;

document.getElementById("gender").textContent = `Gender: ${char.gender}`;
            
document.getElementById("species").textContent = `Species: ${char.species}`;
            
document.getElementById("status").textContent = `Status: ${char.status}`;
        
} else {
            
showNotFound();
        
}
    
} catch (error) {
        
console.error(error);
        
showNotFound();
    
}

}

function showNotFound() {
    
document.getElementById("text").textContent = "No character found";
    
document.getElementById("characterimg").style.display = "none";
    
document.getElementById("gender").textContent = "";
    
document.getElementById("species").textContent = "";
    
document.getElementById("status").textContent = "";

}
