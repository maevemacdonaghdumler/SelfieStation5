let video;
let cnv;
// canvas size, original
let baseW = 540;
let baseH = 700;

// this scales up to fit the github website page , all while keeping the ratios of design the same , credit: https://editor.p5js.org/npuckett/sketches/x5Vi4Ob7U
let scaleFactor = 1.2;

//screen first ever
let youhadImage;

//screen two
let settingsiconImage;
let flashiconImage;
let xiconImage;
let bommerangiconImage;
let gridiconImage;
let downarrowiconImage;
let instagrambottonbarImage;

let IsntExperienceImage;
let screenthree_untexturedImage;
let bottombarImage;
let bottom2transImage;
let boatspfpImage;
let instagramheartImage;

//pfps
let oneImage;
let twoImage;
let threeImage;
let fourImage;
let fiveImage;
let sixImage;
let sevenImage;

//screen last
let feelposterImage;


//. inbetwen screens
let feltniceImage;
let meanImage;
let capturedImage;

let state = "start";

// Buttons
let captureButton, nextButton, restartButton;
let backButton;

// Positive comments
let niceComments = [
  {user: "smilesbysarah", text: "Amazing photo! 😍"},
  {user: "pedro.88", text: "Looking great!"},
  {user: "marie_johnson05", text: "Awesome shot!"}
];

// Negative comments
let meanComments = [
  {user: "secretaccount", text: "Hmm… not your best 😅"},
  {user: "alex.levy54", text: "Really?"},
  {user: "troll99", text: "Try again next time!"}
];

function preload() {

  // INTRO SCREEN
  youhadImage = loadImage("youhad.png");

  // SCREEN ONE
  settingsiconImage = loadImage("settingsicon.png");
  flashiconImage = loadImage("flashicon.png");
  xiconImage = loadImage("xicon.png");
  bommerangiconImage = loadImage("bommerangicon.png");
  gridiconImage = loadImage("gridicon.png");
  downarrowiconImage = loadImage("downarrowicon.png");
  instagrambottonbarImage = loadImage("instagrambottonbar.png");

  // SCREEN TWO
  bottom2transImage = loadImage("bottom2trans.png");
  bottombarImage = loadImage("bottombar.jpg");
  boatspfpImage = loadImage("boatspfp.png");
  instagramheartImage = loadImage("instagramheart.png");

  // SCREEN THREE
  IsntExperienceImage = loadImage("IsntExperience.png");
  screenthree_untexturedImage = loadImage("screenthree_untextured.png");

  // PROFILE PICTURES
  oneImage = loadImage("one.png");
  twoImage = loadImage("two.png");
  threeImage = loadImage("three.png");
  fourImage = loadImage("four.png");
  fiveImage = loadImage("five.png");
  sixImage = loadImage("six.png");
  sevenImage = loadImage("seven.png");

  // INBETWEENERS
  
  feltniceImage = loadImage('feltnice.png');
  meanImage = loadImage('mean.png');
  // FINAL SCREEN
  feelposterImage = loadImage("feelposter2.png");
}

function setup() {

  cnv = createCanvas(baseW * scaleFactor, baseH * scaleFactor);

  // Webcam
  video = createCapture(VIDEO);
  video.size(baseW, baseH);
  video.hide();
//buttons
backButton = createButton("");
backButton.size(160, 40);
styleMainButton(backButton, "Back");

backButton.mousePressed(goBack);
backButton.hide();

// shared button styling helper
function styleMainButton(btn, label) {
  btn.html(label);
  btn.style("font-size", "26px");
  btn.style("border-radius", "50px");
  btn.style("border", "none");
  btn.style("background", "#DB5679");
  btn.style("color", "#ffffff");
  btn.style("cursor", "pointer");
  btn.style("font-weight", "600");
}

// TAKE SELFIE BUTTON
captureButton = createButton("");
captureButton.size(220, 50);
styleMainButton(captureButton, "Take Selfie");
  
  // exact position line 

captureButton.mousePressed(takePhoto);

// NEXT BUTTON
nextButton = createButton("");
nextButton.size(160, 40);
styleMainButton(nextButton, "Next");
  // exct position line 

nextButton.mousePressed(nextScreen);
nextButton.hide();

// RESTART BUTTON
restartButton = createButton("");
restartButton.size(220, 50);
styleMainButton(restartButton, "Restart");
  
  // exct position line 

restartButton.mousePressed(restart);
restartButton.hide();
}

function positionButtons() {
  if (state === "start") {
  nextButton.position(
    cnv.position().x + (width - nextButton.width) / 2,
    cnv.position().y + height + 20
  );
  return;
}

let canvasX = cnv.elt.offsetLeft;
let canvasY = cnv.elt.offsetTop;

  let y = canvasY + height + 20;
  let spacing = 20;

  // LIVE SCREEN (ONLY ONE BUTTON)
  if (state === "live") {

    captureButton.position(
      canvasX + (baseW - captureButton.baseW) / 2,
      y
    );

    return; // STOP HERE
  }

  // FINAL SCREEN (ONLY RESTART)
  if (state === "final") {

    restartButton.position(
      canvasX + (baseW - restartButton.baseW) / 2,
      y
    );

    return;
  }

  // OTHER SCREENS = BACK + NEXT SIDE BY SIDE
  let totalWidth = backButton.width + nextButton.width + spacing;
  let startX = canvasX + (width - totalWidth) / 2;

  backButton.position(startX, y);

  nextButton.position(
    startX + backButton.width + spacing,
    y
  );
}
function draw() {

  // SCALE ENTIRE INSTALLATION
  scale(scaleFactor);

  background(240);
  // button
  positionButtons();

  print(mouseX / scaleFactor, mouseY / scaleFactor);

  // START SCREEN
  if (state === "start") {

    background(0);

    image(youhadImage, 0, 0, baseW, baseH);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(28);

    backButton.hide();
    captureButton.hide();
    nextButton.show();
    restartButton.hide();
  }

  // LIVE CAMERA SCREEN
  else if (state === "live") {

    image(video, 0, 0, baseW, baseH);

    backButton.hide();
    captureButton.show();
    nextButton.hide();
    restartButton.hide();

    // Bottom background
    fill(38, 34, 36);
    rect(0, 550, 550, 450);

    // Divider
    stroke(90);
    line(0, 620, 550, 620);

    // Icons
    image(settingsiconImage, 30, 32, 35, 35);
    image(flashiconImage, 260, 32, 35, 35);
    image(xiconImage, 470, 32, 35, 35);

    // Left graphics
    fill("white");
    textSize(20);
    text("Aa", 43, 240);

    image(bommerangiconImage, 26, 260, 35, 35);
    image(gridiconImage, 19, 310, 55, 35);
    image(downarrowiconImage, 16, 350, 55, 35);

    // Bottom Instagram bar
    image(instagrambottonbarImage, 0, 621, 550, 90);

    // Photo button
    stroke("rgb(78,74,74)");
    ellipse(281, 580, 55, 55);
    ellipse(281, 580, 45, 45);
  }

  // NICE COMMENTS SCREEN
  else if (state === "nice") {

    drawSocialMediaScreen(capturedImage, niceComments);

    backButton.show();
    captureButton.hide();
    nextButton.show();
    restartButton.hide();

    drawNiceComments();
  }
else if (state === "blank1") {

  background('black');
     image(feltniceImage, 0,0, 540,700);

  backButton.show();
  captureButton.hide();
  nextButton.show();
  restartButton.hide();
}
  // TWIST SCREEN
  else if (state === "twist") {

    drawTwistScreen();

    backButton.show();
    captureButton.hide();
    nextButton.show();
    restartButton.hide();
  }

  // MEAN COMMENTS SCREEN
  else if (state === "mean") {

    drawSocialMediaScreen(capturedImage, meanComments);

    backButton.show();
    captureButton.hide();
    nextButton.show();
    restartButton.hide();

    drawMeanComments();
  }
else if (state === "blank2") {

  background('black');
     image(meanImage, 0,0, 540,700);

  backButton.show();
  captureButton.hide();
  nextButton.show();
  restartButton.hide();
}
  // FINAL SCREEN
  else if (state === "final") {

    background(0);

    image(feelposterImage, 0, 0, baseW, baseH);

    backButton.hide();
    captureButton.hide();
    nextButton.hide();
    restartButton.show();
  }
}

// TAKE PHOTO
function takePhoto() {
  capturedImage = video.get();
  state = "nice";
}

// NEXT SCREEN
function nextScreen() {

 

  if (state === "start") state = "live";

  else if (state === "live") state = "nice";

  else if (state === "nice") state = "blank1";

  else if (state === "blank1") state = "twist";

  else if (state === "twist") state = "mean";

  else if (state === "mean") state = "blank2";

  else if (state === "blank2") state = "final";
}


// RESTART
function restart() {
  state = "start";
}

function goBack() {

  if (state === "live") state = "start";
  else if (state === "nice") state = "live";
  else if (state === "blank1") state = "nice";
  else if (state === "twist") state = "blank1";
  else if (state === "mean") state = "twist";
  else if (state === "blank2") state = "mean";
  else if (state === "final") state = "blank2";
}

function advance() {
  if (state === "start") state = "live";
  else if (state === "live") state = "nice";
  else if (state === "nice") state = "blank1";
  else if (state === "blank1") state = "twist";
  else if (state === "twist") state = "mean";
  else if (state === "mean") state = "blank2";
  else if (state === "blank2") state = "final";
}
// SOCIAL MEDIA SCREEN
function drawSocialMediaScreen(photo, comments) {

  background(250);

  let aspect = photo.width / photo.height;

  let photoHeight = 300;
  let photoWidth = photoHeight * aspect;

  image(photo, (baseW - photoWidth) / 2, 0, photoWidth, photoHeight);

  fill(255);
  rect(0, 300, baseW, baseH - 300);

  textSize(16);

  fill(0);

  let y = 320;

  for (let c of comments) {

    fill(100, 150, 240);
    ellipse(20, y + 10, 20, 20);

    fill(0);

    textAlign(LEFT, TOP);

    textStyle(BOLD);
    text(c.user, 50, y);

    textStyle(NORMAL);
    text(c.text, 50, y + 20);

    y += 50;
  }
}

// NICE COMMENTS DRAW
function drawNiceComments() {

  fill('#0e0f10');
  rect(0, 298, 600, 400);

  fill('#0e0f10');
  rect(0, 0, 600, 50);

  imageMode(CENTER);
  image(boatspfpImage, 37.5, 25, 65, 65);
  imageMode(CORNER);

  fill('white');
  textSize(20);
  text("BasedOnATrueStory", 68, 11);

  textSize(11);
  text("Dundalk,Ireland", 68, 32);

  textSize(20);
  text("Comments", 218, 318);

  textSize(12);
  text("For You", 24, 366);

  image(downarrowiconImage, 67, 364, 25, 20);

  fill('white');
  rect(243, 307, 50, 2);

  fill('rgb(173,167,167)');
  rect(0, 346, 600, 2);

  fill('white');
  ellipse(494, 329, 4, 4);
  ellipse(502, 329, 4, 4);
  ellipse(510, 329, 4, 4);

  image(oneImage, 10, 383, 70, 70);

  fill('white');
  textSize(12);
  text("ethan_02", 67, 403);

  textSize(8);
  text("8h", 147, 405);

  textSize(15);
  text("You look gorgeous today", 67, 419);

  image(instagramheartImage, 500, 413, 25, 20);

  textSize(10);
  text("Reply", 69, 440);
  text("Hide", 109, 440);
  text("30", 507, 430);

  image(threeImage, 7, 451, 76, 76);

  textSize(12);
  text("alexie.303", 67, 473);

  textSize(15);
  text("That is so your color!!", 67, 489);

  image(instagramheartImage, 500, 484, 25, 20);

  textSize(8);
  text("8h", 127, 476);

  textSize(10);
  text("Reply", 69, 510);
  text("Hide", 109, 510);
  text("12", 507, 500);

  image(fourImage, 10, 514, 70, 70);

  textSize(12);
  text("sidbakes10", 67, 533);

  textSize(8);
  text("7h", 132, 535);

  textSize(15);
  text("I wish I looked like you!!", 67, 549);

  image(instagramheartImage, 500, 550, 25, 20);

  textSize(10);
  text("Reply", 69, 570);
  text("Hide", 109, 570);
  text("17", 507, 568);

  drawBottomBar();
}

// MEAN COMMENTS DRAW
function drawMeanComments() {

  fill('#0e0f10');
  rect(0, 298, 600, 400);

  fill('#0e0f10');
  rect(0, 0, 600, 50);

  imageMode(CENTER);
  image(boatspfpImage, 37.5, 25, 65, 65);
  imageMode(CORNER);

  fill('white');
  textSize(20);
  text("BasedOnATrueStory", 68, 11);

  textSize(11);
  text("Dundalk,Ireland", 68, 32);

  textSize(20);
  text("Comments", 218, 318);

  textSize(12);
  text("For You", 24, 366);

  image(downarrowiconImage, 67, 364, 25, 20);

  fill('white');
  rect(243, 307, 50, 2);

  fill('rgb(173,167,167)');
  rect(0, 346, 600, 2);

  fill('white');
  ellipse(494, 329, 4, 4);
  ellipse(502, 329, 4, 4);
  ellipse(510, 329, 4, 4);

  image(fiveImage, 10, 383, 70, 70);

  fill('white');
  textSize(12);
  text("clemin_time", 67, 403);

  textSize(8);
  text("8h", 147, 405);

  textSize(15);
  text("this is embarrasing and ridiculous....", 67, 419);

  image(instagramheartImage, 500, 413, 25, 20);

  textSize(10);
  text("Reply", 69, 440);
  text("Hide", 109, 440);
  text("30", 507, 430);

  image(sevenImage, 7, 451, 76, 76);

  textSize(12);
  text("lola73939", 67, 473);

  textSize(15);
  text("gross disgusting", 67, 489);

  image(instagramheartImage, 500, 484, 25, 20);

  textSize(8);
  text("8h", 127, 476);

  textSize(10);
  text("Reply", 69, 510);
  text("Hide", 109, 510);
  text("12", 507, 500);

  image(sixImage, 10, 514, 70, 70);

  textSize(12);
  text("king100", 67, 533);

  textSize(8);
  text("7h", 132, 535);

  textSize(15);
  text("delete this you freak", 67, 549);

  image(instagramheartImage, 500, 550, 25, 20);

  textSize(10);
  text("Reply", 69, 570);
  text("Hide", 109, 570);
  text("17", 507, 568);

  drawBottomBar();
}

// SHARED BOTTOM BAR
function drawBottomBar() {

  noStroke();

  fill('#1f1f1f');
  rect(0, 620, 540, 80);

  stroke(60);
  line(0, 620, 540, 620);

  noStroke();

  image(boatspfpImage, -1, 637, 67, 67);

  textSize(18);
  fill(255);

  let emojis = ["❤️", "🙌", "🔥", "👏", "😢", "😍", "😮", "😂"];

  let startX = 70;
  let endX = 455;

  let usableW = endX - startX;
  let step = usableW / (emojis.length - 1);

  let emojiY = 632;

  for (let i = 0; i < emojis.length; i++) {

    let x = startX + step * i;

    text(emojis[i], x, emojiY);
  }

  fill('#2c2c2c');
  rect(55, 655, 450, 35, 20);

  fill(180);

  textSize(12);
  text("Add a comment...", 75, 667);

  fill(255);
  text("GIF", 470, 667);
}

// TWIST SCREEN
function drawTwistScreen() {

  background('#182e35');

  image(IsntExperienceImage, 0, 0, 540, 700);
}

// KEYBOARD CONTROLS
function keyPressed() {
  if (keyCode === LEFT_ARROW) {
  goBack();
  return false;
}
  

  if (
  key === ' ' ||
keyCode === 32 || // space
keyCode === RIGHT_ARROW ||

keyCode === 13
)
  
  {

    if (state === "start") {
      nextScreen();
    } 

    else if (state === "live") {
      takePhoto();
    }

    else if (
  state === "nice" ||
  state === "blank1" ||
  state === "twist" ||
  state === "mean" ||
  state === "blank2"
) {
  nextScreen();
}

    else if (state === "final") {
      restart();
    }

    return false;
  }
}