// let num = prompt("İkirəqəmli ədəd daxil edin:");

// num = parseInt(num);

// while (String(num).length < 3) {
//   num += 7;
// }

// console.log(num);

/////////////////////////////////////////////////////////

// let N = prompt("Neçə dəfə mesajı yazmaq istəyirsiniz?");

// N = parseInt(N);

// for (let i = 0; i < N; i++) {
//   console.log("I know how to use cycles");
// }

///////////////////////////////////////////////////////

// function isValidNumber(phone) {
//   if (phone.startsWith("+7") && phone.length === 12) {
//     return true;
//   } else {
//     return false;
//   }
// }

// console.log(isValidNumber("+71234567890"));
// console.log(isValidNumber("+7123456789"));
// console.log(isValidNumber("81234567890"));

///////////////////////////////////////////////////////////////////////

// function getNumberFromString(str) {
//   let result = "";

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//       result += str[i];
//     }
//   }

//   return result;
// }

// console.log(getNumberFromString("hell5o wor6ld"));

//---------------------------------------------------------------------------------

// function removeAllExclamation(str) {
//   let result = "";

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] !== "!") {
//       result += str[i];
//     }
//   }

//   result += "!";

//   return result;
// }

// console.log(removeAllExclamation("He!llo! !!FE-25"));

// // ----------------------------------------------------------------------------------------------
// function butunHerflerBoyukdurmu(metn) {
//   if (metn.length === 0) {
//     return false;
//   }

//   return metn === metn.toUpperCase() && metn !== metn.toLowerCase();
// }

// console.log(butunHerflerBoyukdurmu("SALAM"));
// console.log(butunHerflerBoyukdurmu("Salam"));
// console.log(butunHerflerBoyukdurmu("salam"));
// console.log(butunHerflerBoyukdurmu("HELLO WORLD"));
// console.log(butunHerflerBoyukdurmu("123"));
// console.log(butunHerflerBoyukdurmu("SALAM123"));
// // console.log(butunHerflerBoyukdurmu(""));

function basHerfiniBoyut(metn) {
  if (!metn) {
    console.log("");
    return "";
  }

  const netice = metn.charAt(0).toUpperCase() + metn.slice(1);
  console.log(netice);
  return netice;
}

basHerfiniBoyut("salam");
basHerfiniBoyut("murad");
basHerfiniBoyut("javascript");
basHerfiniBoyut("SALAM");
basHerfiniBoyut("salam dünya");
