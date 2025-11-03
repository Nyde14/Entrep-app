document.getElementById("SubmitButton").addEventListener("click", function(event) {

// Collect form data
const fullname = document.getElementById("fullname").value;
const email = document.getElementById("Emailreg").value;
const contact = document.getElementById("contactnumber").value;
const type = document.getElementById("LoanType").value;
const incomeproof= document.getElementById("IncomeProof").value;
const credithistory = document.getElementById("Credithistory").value;
const governmentid = document.getElementById("GovernmentID").value;
const residencyproof = document.getElementById("ResidencyProof").value;
const loanAmount = document.getElementById("LoanAmount").value;
const loanPurpose = document.getElementById("LoanPurpose").value;


localStorage.setItem("fullname", JSON.stringify(fullname));
localStorage.setItem("email", JSON.stringify(email));
localStorage.setItem("contactnumber", JSON.stringify(contact));
localStorage.setItem("LoanType", JSON.stringify(type));
localStorage.setItem("IncomeProof", JSON.stringify(incomeproof));
localStorage.setItem("Credithistory", JSON.stringify(credithistory));
localStorage.setItem("GovernmentID", JSON.stringify(governmentid));
localStorage.setItem("ResidencyProof", JSON.stringify(residencyproof));
localStorage.setItem("LoanAmount", JSON.stringify(loanAmount));
localStorage.setItem("LoanPurpose", JSON.stringify(loanPurpose));
window.location.href = '/RegistrationDone/RegistrationDone.html';
});
