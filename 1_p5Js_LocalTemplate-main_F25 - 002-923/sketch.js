//global variables
//let x = width/2;
//let y = height/2;
let x,y,d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);
  background('blue');
  
  //local variables, control the local numbers
  //assigned variables
  x = width/2;
  y = height/2;
  d = 300;
  
  circle(x,y,d);
  circle(x,y,d/2);
  circle(x,y,d/3);
  circle(x,y,d/4);

}

function draw() {

  //let x = width/2;
  //let y = height/2;
  rectMode(CENTER)
  rect(x,y,d/6);

}
