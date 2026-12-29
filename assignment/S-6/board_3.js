
// Select heading
let heading = document.querySelector("#boardTitle");

// Select urgent notice
let urgentNotice = document.querySelector("li.urgent");

// Change urgent notice styling
urgentNotice.style.color = "red";
urgentNotice.style.fontWeight = "bold";
urgentNotice.style.backgroundColor = "lightyellow";

// Select notice list
let noticeList = document.querySelector("#noticeList");

// Select input
let input = document.querySelector("#newNotice");

// Read input value
let text = input.value;

// Initial notice count
let count = 3;

// Add fourth notice
noticeList.innerHTML += "<li>" + text + "</li>";

// Increase count
count = count + 1;

// Display total notices
document.querySelector("#noticeCount").textContent =
    "Total notices: " + count;

// Change heading color when count is above 3
if (count > 3) {
    heading.style.color = "red";
}
