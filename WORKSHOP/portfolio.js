
const form = document.getElementById("portfolioForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let summary = document.getElementById("summary").value;
    let skills = document.getElementById("skills").value;

    // Get uploaded photo

    let photoFile = document.getElementById("photo").files[0];

    // Get certificates

    let certificates = document.getElementById("certificate").files;

    // Display student details

    document.getElementById("resumeName").innerText = name;

    document.getElementById("resumeEmail").innerText = email;

    document.getElementById("resumeSummary").innerText = summary;

    document.getElementById("resumeSkills").innerText = skills;

    // Display photo

    let photoURL = URL.createObjectURL(photoFile);

    document.getElementById("resumePhoto").src = photoURL;

    // Display certificates

    let certificateList = document.getElementById("resumeCertificates");

    certificateList.innerHTML = "";

    for (let i = 0; i < certificates.length; i++) {

        let li = document.createElement("li");

        li.innerText = certificates[i].name;

        certificateList.appendChild(li);

    }

    // Show generated resume

    document.getElementById("resume").style.display = "block";

});

// Download resume as PDF

function downloadResume() {

    window.print();

}
