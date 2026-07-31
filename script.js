// ===============================
// Online Voting System
// ===============================

// Load saved data
let votes = JSON.parse(localStorage.getItem("votes"));

if (votes == null) {
    votes = {
        "Candidate A": 0,
        "Candidate B": 0,
        "Candidate C": 0,
        "Candidate D": 0,
        "Candidate E": 0
    };
}

// Store names of users who have already voted
let votedUsers = JSON.parse(localStorage.getItem("votedUsers"));

if (votedUsers == null) {
    votedUsers = [];
}

// -------------------------------
// Update Vote Table
// -------------------------------
function updateTable() {

    document.getElementById("voteA").innerHTML = votes["Candidate A"];
    document.getElementById("voteB").innerHTML = votes["Candidate B"];
    document.getElementById("voteC").innerHTML = votes["Candidate C"];
    document.getElementById("voteD").innerHTML = votes["Candidate D"];
    document.getElementById("voteE").innerHTML = votes["Candidate E"];

    let total =
        votes["Candidate A"] +
        votes["Candidate B"] +
        votes["Candidate C"] +
        votes["Candidate D"] +
        votes["Candidate E"];

    document.getElementById("totalVotes").innerHTML =
        "Total Votes : " + total;

    findWinner();
}

updateTable();

// -------------------------------
// Vote Function
// -------------------------------
function vote() {

    let name = document.getElementById("name").value.trim();

    let age = Number(document.getElementById("age").value);

    let candidate =
        document.querySelector('input[name="candidate"]:checked');

    let message = document.getElementById("message");

    // Clear previous message
    message.style.color = "red";
    message.innerHTML = "";

    // Validation
    if (name == "") {
        message.innerHTML = "Please enter your name.";
        return;
    }

    if (isNaN(age) || age <= 0) {
        message.innerHTML = "Please enter a valid age.";
        return;
    }

    if (age < 18) {
        message.innerHTML = "You are not eligible to vote.";
        return;
    }

    if (candidate == null) {
        message.innerHTML = "Please select a candidate.";
        return;
    }

    // Duplicate vote check
    if (votedUsers.includes(name.toLowerCase())) {
        message.innerHTML =
            "You have already voted.";
        return;
    }

    // Confirmation
    let ok = confirm(
        "Vote for " + candidate.value + " ?"
    );

    if (!ok)
        return;

    // Add Vote
    votes[candidate.value]++;

    // Save voter
    votedUsers.push(name.toLowerCase());

    // Save in localStorage
    localStorage.setItem(
        "votes",
        JSON.stringify(votes)
    );

    localStorage.setItem(
        "votedUsers",
        JSON.stringify(votedUsers)
    );

    // Update table
    updateTable();

    // Date
    let now = new Date();

    document.getElementById("dateTime").innerHTML =
        "Last Vote : " +
        now.toLocaleString();

    // Success message
    message.style.color = "green";

    message.innerHTML =
        "Thank You " +
        name +
        "! Your vote has been recorded.";

    // Clear Form
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";

    candidate.checked = false;
}

// -------------------------------
// Find Winner
// -------------------------------
function findWinner() {

    let winner = "";

    let max = -1;

    for (let person in votes) {

        if (votes[person] > max) {

            max = votes[person];

            winner = person;
        }
    }

    if (max == 0) {
        winner = "-";
    }

    document.getElementById("winner").innerHTML =
        "Winner : " +
        winner +
        " (" +
        max +
        " votes)";
}

// -------------------------------
// Reset Election
// -------------------------------
function resetElection() {

    let ok =
        confirm("Reset the complete election?");

    if (!ok)
        return;

    votes = {
        "Candidate A": 0,
        "Candidate B": 0,
        "Candidate C": 0,
        "Candidate D": 0,
        "Candidate E": 0
    };

    votedUsers = [];

    localStorage.removeItem("votes");
    localStorage.removeItem("votedUsers");

    updateTable();

    document.getElementById("message").innerHTML =
        "Election Reset Successfully.";

    document.getElementById("message").style.color =
        "blue";

    document.getElementById("dateTime").innerHTML = "";
}

// -------------------------------
// Dark Mode
// -------------------------------
function darkMode() {

    document.body.classList.toggle("dark");

}