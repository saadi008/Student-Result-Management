var studentCount = +prompt("How many students result do you want to add?");
var subjectCount = +prompt("How many subjects for each student?");
var subjects = [];

for (var i = 0; i < subjectCount; i++) {
    var subjName = prompt("Enter subject name " + (i + 1) + ":");
    subjName = subjName.charAt(0).toUpperCase() + subjName.slice(1).toLowerCase();
    subjects.push(subjName);
}

var students = [];

for (var i = 0; i < studentCount; i++) {
    var name = prompt("Enter name of student " + (i + 1) + ":");
    name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

    var marks = [];
    var total = 0;
    var fail = [];

    for (var j = 0; j < subjectCount; j++) {
        var mark = +prompt("Enter marks (out of 100) for " + name + " in " + subjects[j] + ":");
        marks.push(mark);
        total += mark;

        if (mark < 50) {
            fail.push(subjects[j]);
        }
    }

    var percentage = (total / (subjectCount * 100)) * 100;
    var grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "Fail";
    }

    var status = (fail.length > 0) ? "Fail" : "Pass";

    students.push({
        name: name,
        marks: marks,
        total: total,
        percentage: percentage,
        grade: grade,
        fails: fail,
        status: status
    });
}

var topper = students[0];
for (var k = 1; k < students.length; k++) {
    if (students[k].percentage > topper.percentage) {
        topper = students[k];
    }
}

for (var i = 0; i < students.length; i++) {
    var stud = students[i];
    document.write("<div class='result-card'>");
    document.write("<h3>Result of " + stud.name + "</h3>");

    for (var j = 0; j < subjectCount; j++) {
        document.write(subjects[j] + " : " + stud.marks[j] + "/100<br/>");
    }

    if (stud.fails.length > 0) {
        document.write("<b>❌ Failed in: " + stud.fails.join(", ") + "</b><br/>");
    }

    document.write("Total marks: " + stud.total + "/" + (subjectCount * 100) + "<br/>");
    document.write("Percentage: " + stud.percentage.toFixed(2) + "%<br/>");
    document.write("Grade: " + stud.grade + "<br/>");
    document.write("Overall Status: " + stud.status + "<br/>");
    document.write("</div>");
}

document.write("<div class='topper'>🏆 Topper is " + topper.name + " with " + topper.percentage.toFixed(2) + "%</div>");
