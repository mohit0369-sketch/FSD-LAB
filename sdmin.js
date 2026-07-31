// Username & Password
const adminUsername = "admin";
const adminPassword = "12345";

// Login
function login() {

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === adminUsername && pass === adminPassword) {

        document.getElementById("dashboard").style.display = "block";

        document.getElementById("msg").innerHTML =
        "Login Successful";

        document.getElementById("msg").style.color = "green";

        refreshData();

    }
    else{

        document.getElementById("msg").innerHTML =
        "Invalid Username or Password";

        document.getElementById("msg").style.color = "red";
    }
}

// Load Votes
function refreshData(){

    let votes =
    JSON.parse(localStorage.getItem("votes"));

    if(votes==null){

        votes = {
            "Candidate A":0,
            "Candidate B":0,
            "Candidate C":0,
            "Candidate D":0,
            "Candidate E":0
        };
    }

    document.getElementById("voteA").innerHTML =
    votes["Candidate A"];

    document.getElementById("voteB").innerHTML =
    votes["Candidate B"];

    document.getElementById("voteC").innerHTML =
    votes["Candidate C"];

    document.getElementById("voteD").innerHTML =
    votes["Candidate D"];

    document.getElementById("voteE").innerHTML =
    votes["Candidate E"];

    let winner = "";
    let max = -1;

    for(let candidate in votes){

        if(votes[candidate] > max){

            max = votes[candidate];
            winner = candidate;
        }
    }

    if(max == 0){
        winner = "-";
    }

    document.getElementById("winner").innerHTML =
    "🏆 Winner : " + winner + " (" + max + " votes)";
}

// Reset
function resetElection(){

    let ok =
    confirm("Reset all votes?");

    if(!ok)
        return;

    localStorage.removeItem("votes");
    localStorage.removeItem("votedUsers");

    refreshData();

    alert("Election Reset Successfully");
}