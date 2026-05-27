//connection check
console.log("hello world 🦧");

// selectors
// .querySelector
// for first element "h1"
// for first element with class name ".class-name"
// for id "#id-name"

// .querySelectorAll - all matching elements to an 'array like'
// can clg the list, select with index [0], of loop through it.

//  LOCATION CAROUSEL
const locationCarousel = document.querySelector(".location-carousel");
const locationImage = document.querySelector(".location-image");




// location image array (could also store the images in variables first to make array shorter with shorter names)
const locationImageArray = ["./images/location_1.avif", "./images/location_2.jpg", "./images/location_3.jpeg", "./images/location_4.webp","./images/location_5.avif","./images/location_6.webp"];

// LOCATION CAROUSEL FUNCTIONS
//variable to hold current carousel index
let currentLocationImageIndex = 0;

//variable to hold current location image file path
let currentLocationImage = locationImageArray[currentLocationImageIndex];



//function to cycle images forward 
// anonymous arrow function
locationCarousel.addEventListener('click', (event) =>{
    const clickedButton = event.target;

    // check if user clicked our forward or back button
    // if they clicked something else inside our div - do nothing and stop function
    // is it NOT the back button && is it NOT the forward button
    if (!clickedButton.classList.contains("location-back") 
        && !clickedButton.classList.contains("location-forward") ) 
        
        //do nothing and 'stop' (return) if user clicked elsewhere
        {return;
    }

    // cycle forwards
    if(clickedButton.classList.contains("location-back")){

        // check current location in the index, if at beginning (0), move to end of array .length-1 (works because .length starts from one, array starts from 0)
        if(currentLocationImageIndex === 0){
            currentLocationImageIndex = locationImageArray.length-1;            
        }
        // if not at beginning - move back one --
        else {
            currentLocationImageIndex --;
        }
    }


    else if (clickedButton.classList.contains("location-forward")){

        // check current location in the index, if at beginning (0), move to end of array .length-1 (works because .length starts from one, array starts from 0)
        if(currentLocationImageIndex === locationImageArray.length-1){
            currentLocationImageIndex = 0;            
        }
        // if not at the end - move forward one ++
        else {
            currentLocationImageIndex ++;
        }
    }
    
    //now after updating the currentLocationImageIndex forwards or backwards (-- or ++)  with our if/else depending on what button was clicked
    // update the curentlLocationImage variable to this new array index position
    currentLocationImage = locationImageArray[currentLocationImageIndex];
    // and then update the html img tag to be the new updated currentLocationImage file path
    locationImage.src = currentLocationImage


});

// you could also add automatic rotations with setInterval
// would have to solve stutter problem if user clicks at the same time interval would also change it.
// use clearInterval






// LOGIC AND FUNCTIONS FOR ul to update images 
// each item in the list has multiple classes
// use first class name they all have to loop through and assign event listener
// use second class to call update function and pass class name to function

//generally selectors should be all up top together, added here for easier readability

//select all the list items
const classItems = document.querySelectorAll(".class-list-item")

//select class-image div for background image
const classImage = document.querySelector(".class-image")

//select class description text to update on selection
const classDescription = document.querySelector(".class-description")

//set classImage to default-image by default
classImage.classList.add("default-image")

// event listener for class select from user - pass to update function
classItems.forEach(function(item) {
    item.addEventListener("click", function() {

        let selectedClass;
        // looks at class name and uses to call and pass to update function
        // you can do this with if / else logic like below
        // if (item.classList.contains("fighter")){
        //     selectedClass = "fighter";
        // }
        // else if (item.classList.contains("mage")){
        //     selectedClass = "mage";
        // }
        // else if (item.classList.contains("magical-creature")){
        //     selectedClass = "magical-creature";
        // }

        //OR you can do it using the index position of the class on the <li>
        selectedClass = item.classList[1]

        // calls update function and passes selectedClass
        changeClass(selectedClass);

    } )
});


// function to update our class image and text
function changeClass (selection) {
    
    // first remove any previous selections and default
    classImage.classList.remove("default-image","fighter-image", "mage-image", "magical-creature-image");
    
    if (selection === "fighter") {
        // add the class to our image container - css class with this background image will now be shown
        classImage.classList.add("fighter-image");
        // update the class-description text to be right for this class
        classDescription.textContent = " Tenacious and full of heart the fighter perseveres to the end"

    } 
    else if (selection === "mage") {
        classImage.classList.add("mage-image");
        classDescription.textContent = "Wonder, and exploration of the unknown drive the mage to great discoveries and through magical journeys";
    }
    else if (selection === "magical-creature") {
        classImage.classList.add("magical-creature-image");
        classDescription.textContent = "Who wouldn't want to be a magical creature?";
    }
    else if (selection === "magical-creature") {
        classImage.classList.add("magical-creature-image");
        classDescription.textContent = "Who wouldn't want to be a magical creature?";
    }



};
