
const bcrypt = require("bcryptjs");
const readline = require("readline");

readline.emitKeypressEvents(process.stdin);

if (process.stdin.isTTY) {
  process.stdin.setRawMode(true);
}

let password = "";

process.stdout.write("Create your Admin password (minimum 12 characters): ");

process.stdin.on("keypress", async (character, key) => {
  if (key.ctrl && key.name === "c") {
    process.stdout.write("\nCancelled.\n");
    process.exit();
  }

  if (key.name === "return") {
    process.stdin.setRawMode(false);
    process.stdin.pause();
    process.stdout.write("\n");

    if (password.length < 12) {
      console.log("Password must be at least 12 characters.");
      process.exit(1);
    }

    const hash = await bcrypt.hash(password, 12);

    console.log("\nYour password hash is:\n");
    console.log(hash);

    process.exit();
  }

  if (key.name === "backspace") {
    password = password.slice(0, -1);
    process.stdout.write("\b \b");
    return;
  }

  if (character && !key.ctrl && !key.meta) {
    password += character;
    process.stdout.write("*");
  }
});
