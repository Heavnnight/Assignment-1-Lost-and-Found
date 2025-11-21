
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background("#010610");
  
  
  //road
  fill("rgb(38,35,35)");
  noStroke();
  rect(0,300,width,100)
  strokeWeight(4);
  stroke("rgb(255,255,255))");
  line(50, 350, 100, 350);
  line(150, 350, 200, 350);
  line(250, 350, 300, 350);
  line(350, 350, 400, 350);
  
  //buildings
  fill("#345978");
  stroke(0);    
  strokeWeight(1);
  rect(0, 160, 90, 150);
  fill( "#691D1D");
  rect(80, 160, 90, 140);
  fill("#986F50");
  rect(170, 160, 90, 150);

  fill( "#6B4428");
  rect(250, 160, 160, 140);
  
  //garage
  fill(100)
  rect(260,260,70,60);
  stroke(0);
  strokeWeight(1);
  line(260, 270, 330, 270);
  line(260, 280, 330, 280);
  line(260, 290, 330, 290);
  line(260, 300, 330, 300);
  line(260, 310, 330, 310);
  
  //doors
  fill("rgb(80,75,65)")
  rect(5,260,30,60);
  
  fill("black")
  ellipse(30, 280, 5,5); 
  
  fill("rgb(27,23,24)")
  rect(90,260,30,60);
   
  fill("rgb(54,48,48)")
  rect(180,260,30,60);
  
  fill("rgb(135,135,123)")
  rect(360,260,30,60);
  fill("black")
  ellipse(385, 280, 5,5); 
  
  
  
  //Sidewalk
  fill("rgb(91,89,72)");
  rect(0, 300, width, 20);
  

  function drawCloud(){
  noStroke();
  fill("rgb(223,235,249)");
  ellipse(0, 0, 60, 40);      
  ellipse(-20, 2, 50, 30);     
  ellipse(30, 1, 50, 30);      
}
  push();             
  translate(30, 100);     
  drawCloud();           
  pop();


  push();
  translate(300, 70);
  drawCloud();
  pop();
  push();
  translate(200, 120);
  drawCloud();
  pop();
  push();
  translate(130, 50);
  drawCloud();
  pop();
 

  //windows
  fill(230, 230, 163);
  stroke(0);
  strokeWeight(1);
  rect(5, 200, 20, 40);
  line(5, 220, 25, 220);
  rect(30, 200, 20, 40);
  line(30, 220, 50, 220);
  rect(55, 200, 20, 40);
  line(55, 220, 75, 220);
  rect(90, 200, 70, 40);
  line(90, 220, 160, 220); 
  
  rect(175, 200, 70, 35);
  rect(270, 180, 15, 20);  
  rect(290, 180, 15, 20);  
  rect(310, 180, 15, 20); 
  rect(330, 180, 15, 20);  
  rect(350, 180, 15, 20);
  rect(370, 180, 15, 20);  
  
  rect(270, 205, 15, 20);  
  rect(290, 205, 15, 20);  
  rect(310, 205, 15, 20); 
  rect(330, 205, 15, 20);  
  rect(350, 205, 15, 20);
  rect(370, 205, 15, 20);  
  
  rect(270, 230, 15, 20);  
  rect(290, 230, 15, 20);  
  rect(310, 230, 15, 20); 
  rect(330, 230, 15, 20);  
  rect(350, 230, 15, 20);
  rect(370, 230, 15, 20); 
  
  //train station
  
    drawStation(140);
}

function drawStation(y) {
  fill(60);
  rect(0, y, width, 28);

  stroke(60);
  strokeWeight(12);
  line(50, 152, 50, 300);  
  line(200, 152, 200, 300); 
  line(350, 152, 350, 300); 
  
  noStroke();
  
  fill("rgb(113,110,105)");
  rect(50,120,160,30);

  fill(100, 180, 220);
  rect(60, 125, 20, 15);
  rect(90, 125, 20, 15);
  rect(120, 125, 20, 15);
  rect(150, 125, 20, 15);
  rect(180, 125, 20, 15);

  
  //car1
   fill("#32325A");                  
  rect(180, 320, 115, 40);       
  fill("rgb(0,0,0)");
  ellipse(200, 360, 20, 20);    
  ellipse(265, 360, 20, 20);  
  fill("rgb(255,255,6)")
  rect(290,330,7,20)
  fill("#32325A");                  
  rect(190, 300, 70, 40);  
   fill("rgb(177,177,213)");                  
   rect(200, 310, 25, 25); 
  fill("rgb(177,177,213)");                  
   rect(230, 310, 25, 25); 
  
  //car2
  fill("#FFE762");                  
  rect(60, 290, 115, 40);    
  fill("black");
  ellipse(80, 330, 20, 20);    
  ellipse(150, 330, 20, 20);  
  fill("rgb(255,254,244)")
  rect(60,300,7,20)
  fill("#FFE762");                  
  rect(80, 270, 70, 40);  
   fill("rgb(255,255,50)");
  
   fill("rgb(174,215,227)");                  
   rect(90, 280, 25, 25); 
  
   fill("rgb(174,215,227)");                  
   rect(120, 280, 25, 25); 
  
  
  //stars
  fill("rgb(235,205,158)");
  circle(50, 50, 6);
  circle(120, 80, 5);
  circle(200, 40, 5);
  circle(300, 100, 4);
  circle(300, 20, 4);
  

    
  
  
  
  


}