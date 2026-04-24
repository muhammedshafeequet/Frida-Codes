Java.perform(function () {
var Main = Java.use('com.ad2001.frida0x2.MainActivity');

// Call the function and store the result
var flag = Main.get_flag(4919);

// Print the result so you can see it in Kali!
console.log("[*] Result from get_flag: " + flag);

});
