var meetingDate = prompt("Enter Meeting Date (YYYY-MM-DD):");

var startTime = prompt("Enter Starting Time (HH:MM):");

var duration = Number(prompt("Enter Meeting Duration (Minutes):"));

var meeting = new Date(meetingDate);

var time = startTime.split(":");

var hours = Number(time[0]);
var minutes = Number(time[1]);

meeting.setHours(hours);
meeting.setMinutes(minutes);

var start = meeting.getTime();

var end = start + (duration * 60 * 1000);

var current = new Date().getTime();

var ending = new Date(end);

var endHours = ending.getHours();
var endMinutes = ending.getMinutes();

if (current < start) {
    alert("Meeting Status: Upcoming");
}
else if (current >= start && current < end) {
    alert("Meeting Status: Ongoing");
}
else {
    alert("Meeting Status: Completed");
}

alert("Meeting Ending Time: " + endHours + ":" + endMinutes);