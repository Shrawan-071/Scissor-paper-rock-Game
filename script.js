let intervalId;
let player= 0;
let computer = 0;
const photos = ["paper.jpeg", "rock.jpeg", "scissor.jpeg"];
function changePhoto() {


  const randomIndex = Math.floor(Math.random() * photos.length);
  document.getElementById("playerChoice").src = photos[randomIndex];
  document.getElementById("computerChoice").src = photos[randomIndex];
}

function start() {
intervalId =  setInterval(changePhoto, 100);
  changePhoto();
  document.getElementById("start").classList.add("hide");
  document.getElementById("announcement").classList.add("hide");
  document.getElementById("Scissor").classList.remove("hide");
  document.getElementById("Paper").classList.remove("hide");
  document.getElementById("Rock").classList.remove("hide");
  document.getElementById("display").classList.remove("hide");
}

function Scissor() {
  clearInterval(intervalId);
  document.getElementById("announcement").classList.remove("hide");

  const randomIndex = Math.floor(Math.random() * photos.length);
  document.getElementById("computerChoice").src = photos[randomIndex];
  console.log(photos[randomIndex]);
  document.getElementById("playerChoice").src = "scissor.jpeg";
  document.getElementById("start").classList.remove("hide");
    document.getElementById("Scissor").classList.add("hide");
    document.getElementById("Paper").classList.add("hide");
    document.getElementById("Rock").classList.add("hide");
  if (photos[randomIndex] == "scissor.jpeg") {
    document.getElementById("announcement").innerText = "Draw !";
  } else if (photos[randomIndex] == "paper.jpeg") {
    document.getElementById("announcement").innerText = "Player Won!";
    player++;
    document.getElementById("displayCount").innerText =
      " Player : " + player + "Computer : " + computer;
  }
   else if (photos[randomIndex] == "rock.jpeg") {
    document.getElementById("announcement").innerText = "Computer Won!";
    computer++;
    document.getElementById("displayCount").innerText =
      " Player : " + player + "Computer : " + computer;
  }

}


function Paper() {
  clearInterval(intervalId);
  document.getElementById("announcement").classList.remove("hide");

  const randomIndex = Math.floor(Math.random() * photos.length);
  document.getElementById("computerChoice").src = photos[randomIndex];
  console.log(photos[randomIndex]);
  document.getElementById("playerChoice").src = "paper.jpeg";
  document.getElementById("start").classList.remove("hide");
  document.getElementById("Scissor").classList.add("hide");
  document.getElementById("Paper").classList.add("hide");
  document.getElementById("Rock").classList.add("hide");
  if (photos[randomIndex] == "paper.jpeg") {
    document.getElementById("announcement").innerText = "Draw !";
  } else if (photos[randomIndex] == "rock.jpeg") {
    document.getElementById("announcement").innerText = "Player Won!";
    player++;
    document.getElementById("displayCount").innerText =
      " Player : " + player + "Computer : " + computer;
  } else if (photos[randomIndex] == "scissor.jpeg") {
    document.getElementById("announcement").innerText = "Computer Won!";
    computer++;
    document.getElementById("displayCount").innerText =
      " Player : " + player + "Computer : " + computer;
  }
}


function Rock() {
  clearInterval(intervalId);
  document.getElementById("announcement").classList.remove("hide");

  const randomIndex = Math.floor(Math.random() * photos.length);
  document.getElementById("computerChoice").src = photos[randomIndex];
  console.log(photos[randomIndex]);
  document.getElementById("playerChoice").src = "rock.jpeg";
  document.getElementById("start").classList.remove("hide");
  document.getElementById("Scissor").classList.add("hide");
  document.getElementById("Paper").classList.add("hide");
  document.getElementById("Rock").classList.add("hide");
  if (photos[randomIndex] == "rock.jpeg") {
    document.getElementById("announcement").innerText = "Draw !";
  } else if (photos[randomIndex] == "scissor.jpeg") {
    document.getElementById("announcement").innerText = "Player Won!";
    player++;
    document.getElementById("displayCount").innerText =
      " Player : " + player + "Computer : " + computer;
  } else if (photos[randomIndex] == "paper.jpeg") {
    document.getElementById("announcement").innerText = "Computer Won!";
    computer++;
    document.getElementById("displayCount").innerText =
      " Player : " + player + "Computer : " + computer;
  }
}
