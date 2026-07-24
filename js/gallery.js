/*Name this external file gallery.js*/

function upDate(previewPic) {
  /* In this function you should 
     1) change the url for the background image of the div with the id = "image" 
     to the source file of the preview image
     
     2) Change the text of the div with the id = "image" 
     to the alt text of the preview image
  */
  
  // Optional debugging logs to verify the event and parameters in the console
  console.log("Hovered image alt:", previewPic.alt);
  console.log("Hovered image src:", previewPic.src);

  // 1. Change background image of #image div to the preview image URL
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";

  // 2. Change text inside #image div to the preview image alt text
  document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
  /* In this function you should
     1) Update the url for the background image of the div with the id = "image" 
     back to the original-image. You can use the css code to see what that original URL was
     
     2) Change the text of the div with the id = "image" 
     back to the original text. You can use the html code to see what that original text was
  */

  // 1. Reset background image URL back to empty (url(''))
  document.getElementById("image").style.backgroundImage = "url('')";

  // 2. Reset text back to original default text from HTML
  document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}
