const accountId = 302012
let accountEmail = "sandeep.rongali@google.com"
var accountPassword = "jaipur302012"
accountCity = "Jaipur"
let accountState;

// accountId = 302013 // No Changes allowed for  const

accountEmail = "s.r@google.com"
accountPassword = "302012jaipur"
accountCity = "jaiPuR"

/*
Prefer not to use "var"
Beacause of issue in block scope and functional scope "{... ...}""
*/

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

