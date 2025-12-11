const prompt = require('prompt-sync')();

let Results = [];

let User_Age;
let User_LastName;
let User_FirstName;

let users = 0;

let running = true;

while (running) {
    try {
        console.log("=".repeat(50));
        User_FirstName = prompt("Whats Your First Name : ");
        User_LastName = prompt("Whats Your Last Name : ");
        User_Age = Number(prompt("How Old Are You : "));
    }

    catch (input_error) {
        console.log("Please Enter Valid Value in Input ! Try Again !");
    }

    if (User_FirstName.length < 2 || User_FirstName.length > 20){
        console.log("Please Enter Valid Fist Name !");
    }

    else if (isNaN(User_Age) || User_Age < 1 || User_Age > 120) {
        console.log("Please Enter Valid Age ! ");
    }

    else {
        users++;

        const userData = {
            id: users,
            Name: `${User_FirstName} ${User_LastName}`,
            Age: User_Age,
            Status: User_Age >= 18 && User_Age <= 30 ? "Can Join To This App !" : "Cant Join To This APP !"
        };

        Results.push(userData);

        console.log(`✅ User ${users} added successfully!`);
        console.log(`   Name: ${userData.Name}`);
        console.log(`   Age: ${userData.Age}`);
        console.log(`   Status: ${userData.Status}\n`);
    }

    if(User_FirstName === "exit" || User_LastName === "exit" || User_Age.toString() === "exit") {
        exit();
    }

    function exit() {
        const eligibleUsers = Results.filter(user => user.Status === "Can Join To This App !");

        if (eligibleUsers.length === 0) {
            console.log("No users are eligible to join the app.");
        } else {
            console.log("=".repeat(50));
            console.log(`Total Eligible Users: ${eligibleUsers.length}\n`);

            eligibleUsers.forEach(user => {
                console.log(`ID: ${user.id} | ${user.Name.padEnd(25)} | Age: ${user.Age.toString().padEnd(3)} | Status: ${user.Status}`);
            });
        }

        console.log("=".repeat(50));

        console.log("\n" + "=".repeat(50));
        console.log("SUMMARY:");
        console.log("=".repeat(50));
        console.log(`Total Registered Users: ${Results.length}`);
        console.log(`Eligible Users (18-30 years): ${eligibleUsers.length}`);
        console.log(`Ineligible Users: ${Results.length - eligibleUsers.length}`);
        console.log("=".repeat(50));
        running = false;
    }
}