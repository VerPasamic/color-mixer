
 // Get the rest of the variables for blue and green
 let redSlider = document.getElementById("red");
 //let greenSlider = 
 //let blueSlider = 
 let redValue = document.getElementById("redValue");
 //let greenValue = 
 //let blueValue = 
 let colorDisplay = document.getElementById("colorDisplay");
 let colorCode = document.getElementById("colorCode");

 function updateColor() {
     // YOUR CODE GOES HERE
     // Uncomment the needed lines
     // 1. Get the current values from all three sliders
     // let red = 
     // let green = 
     // let blue = 
     
     // 2. Create a CSS color string like "rgb(255, 0, 0)"
     // let rgbColor = 
     
     // 3. Set the background color of the colorDisplay box
     // colorDisplay.style.backgroundColor = 
     
     // 4. Update the colorCode text to show the current RGB values
     // colorCode.textContent = 
 }

 // Event listeners that call updateColor when sliders change
 redSlider.addEventListener("input", function() {
     redValue.textContent = redSlider.value;
     updateColor();
 });

 greenSlider.addEventListener("input", function() {
     greenValue.textContent = greenSlider.value;
     updateColor();
 });

 blueSlider.addEventListener("input", function() {
     blueValue.textContent = blueSlider.value;
     updateColor();
 });

 // Initialize the display
 updateColor();