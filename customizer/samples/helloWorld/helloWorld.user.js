// ==UserScript==
// @copyright    Copyright HCL Technologies 2026
//
// @name         helloWorld
// @version      0.2
// @description  *** PROTOTYPE CODE *** greets the logged-in user on the Home Page
//
// @namespace    http://ibm.com
//
// @author       Hello World (aka You!)
//
// @include      *://*/homepage/*
//
// @exclude
//
// @run-at       document-end
//
// ==/UserScript==

if (typeof(dojo) != "undefined") {
    require(["dojo/domReady!"], function() {
        try {
            // Retrieve the logged-in user's display name from Connections globals
            var getLoggedInUserName = function() {
                if (typeof lconn !== "undefined" && lconn.core && lconn.core.auth && typeof lconn.core.auth.getUser === "function") {
                    var user = lconn.core.auth.getUser();
                    if (user && user.displayName) {
                        return user.displayName;
                    }
                }
                if (typeof icUser !== "undefined" && icUser && icUser.displayName) {
                    return icUser.displayName;
                }
                if (typeof lconn !== "undefined" && lconn.homepage && lconn.homepage.userName) {
                    return lconn.homepage.userName;
                }
                return "World";
            };

            // Utility function to wait for a specific element of the page to load
            var waitFor = function(callback, elXpath, elXpathRoot, maxInter, waitTime) {
                if (!elXpathRoot) var elXpathRoot = dojo.body();
                if (!maxInter) var maxInter = 10000;  // number of intervals before expiring
                if (!waitTime) var waitTime = 1;      // 1000 = 1 second
                if (!elXpath) return;
                var waitInter = 0;
                var intId = setInterval(function() {
                    if (++waitInter < maxInter && !dojo.query(elXpath, elXpathRoot).length) return;

                    clearInterval(intId);
                    if (waitInter >= maxInter) {
                        console.log("**** WAITFOR [" + elXpath + "] WATCH EXPIRED!!! interval " + waitInter + " (max:" + maxInter + ")");
                    } else {
                        console.log("**** WAITFOR [" + elXpath + "] WATCH TRIPPED AT interval " + waitInter + " (max:" + maxInter + ")");
                        callback();
                    }
                }, waitTime);
            };

            // Wait until the "loading..." node has been hidden before customizing the page
            waitFor(function() {
                var shareTitle = dojo.query("span.shareSome-title")[0];
                if (shareTitle) {
                    shareTitle.textContent = "Hello " + getLoggedInUserName() + "! ";
                }
            }, ".lotusStreamTopLoading div.loaderMain.lotusHidden");

        } catch (e) {
            alert("Exception occurred in helloWorld: " + e);
        }
    });
}