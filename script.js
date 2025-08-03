var SiteNameInput = document.getElementById("SiteName");
var SiteUrlInput = document.getElementById("SiteUrl");
var table = document.getElementById("tableBody");
var urlRegix =
  /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*$)/im;
var nameRegix = /^(\w{3,}|\s)+(\w)*$/im;
// console.log(table.innerHTML)
var popMassage= document.getElementById("toast")
var popMassageinner =document.getElementById("innertoast")
console.log(popMassageinner )
var sites = [];
var cartona = "";

function DataRestore() {
  // here i check if the local stoage is not empty to not throw error
  if (localStorage.getItem("sites") != null) {
    sites = JSON.parse(localStorage.getItem("sites"));
    Display();
  } else {
    return;
  }
}

DataRestore();

function Submit() {
  if (
    SiteNameInput.value != "" &&
    SiteUrlInput.value != "" &&
    isValid(urlRegix, SiteUrlInput) &&
    isValid(nameRegix, SiteNameInput)
  ) {
    console.log("submiting");
    var site = {
      SiteName: SiteNameInput.value,
      SiteUrl: SiteUrlInput.value,
    };
    sites.push(site);
    SavetoLocal();
    ClearFilleds();
    Display();
  }
  else {
    ShowPopMassage();
  }
}

// every submit these function is called it overwrite the same Key
function SavetoLocal() {
  localStorage.setItem("sites", JSON.stringify(sites));
}

function ClearFilleds() {
  SiteNameInput.value = "";
  SiteUrlInput.value = "";
  SiteNameInput.classList.remove("is-valid");
  SiteUrlInput.classList.remove("is-valid");
}

function Display() {
  table.innerHTML = "";
  var cartona = "";
  for (var i = 0; i < sites.length; i++) {
    cartona += `
        <tr class="text-center">
        <td >${i}</td>
        <td>${sites[i].SiteName}</td>
        <td><a href = "${sites[i].SiteUrl}"> <button type="button" class="btn btn-success">Visit <i class="fa-solid fa-eye" style="color: #ffffff;"></i></button></a></td>
        <td><button type="button" class="btn btn-danger" onClick ="Delete(${i})" >Delete<i class="fa-solid fa-trash" style="color: #ffffff;"></i></button></td>
        </tr>
        
        
        
        
        
        
        `;
    console.log(sites[i].SiteUrl);
  }
  table.innerHTML = cartona;
}
function Delete(id) {
  sites.splice(id, 1);
  SavetoLocal();
  Display();
}

function isValid(regix, Input) {
  if (regix.test(Input.value)) {
    console.log(" is valid");
    Input.classList.add("is-valid");
    Input.classList.remove("is-invalid");
    return true;
  } else {
    console.log("  is not invalid");
    Input.classList.add("is-invalid");
    Input.classList.remove("is-valid");
    return false;
  }
}



function closePopMassage()
{

   popMassage.classList.replace("d-flex","d-none")
  
}


function ShowPopMassage()
{
  popMassage.classList.replace  ("d-none","d-flex")
  // popMassageinner.classList.replace("d-none","d-block")
}
