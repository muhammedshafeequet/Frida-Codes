/*

    Frida Script for com.ad2001.frida0x3
    Target: Bypass Checker.code comparison to trigger decryption
    */

Java.perform(function() {
console.log("[*] Script loaded. Searching for Checker class…");

// 1. Identify the target class
var Checker = Java.use("com.ad2001.frida0x3.Checker");

// 2. Manipulate the static field 'code'
// Since the logic checks if (r0 == 512), we set it to 512.
Checker.code.value = 512;

console.log("[+] Successfully set Checker.code to: " + Checker.code.value);

// Optional: Hooking the onClick to see the event fire
// The class name for the anonymous inner class is com.ad2001.frida0x3.MainActivity$1
var MainActivityInner = Java.use("com.ad2001.frida0x3.MainActivity$1");

MainActivityInner.onClick.implementation = function(v) {
    console.log("[*] Button clicked! Checker.code value is: " + Checker.code.value);
    
    // Calling the original implementation
    this.onClick(v);
    
    console.log("[+] Check bypassed. Decryption logic should have executed.");
};

});
