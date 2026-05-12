const API = "http://localhost:8081/jobs";

// LOAD JOBS
function loadJobs() {
    fetch(API)
    .then(res => res.json())
    .then(data => {

        let html = "";

        data.forEach(job => {
            html += `
                <div class="job">
                    <h3 onclick="showJob('${job.title}','${job.company}','${job.location}','${job.salary}')">
                        ${job.title}
                    </h3>

                    <p>${job.company}</p>

                    <button onclick="deleteJob(${job.id})">
    Delete
</button>sss

<button onclick="editJob(${job.id}, '${job.title}', '${job.company}', '${job.location}', '${job.salary}')">
    Edit
</button>

<button onclick="applyJob('${job.title}')">
    Apply Job
</button>
                </div>
            `;
        });

        document.getElementById("jobList").innerHTML = html;
    });
}

// ADD JOB
function addJob() {

    let job = {
        title: document.getElementById("title").value,
        company: document.getElementById("company").value,
        location: document.getElementById("location").value,
        salary: document.getElementById("salary").value
    };

    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(job)
    })
    .then(res => res.json())
    .then(data => {

        alert("Job Added Successfully");

        // CLEAR INPUTS
        document.getElementById("title").value = "";
        document.getElementById("company").value = "";
        document.getElementById("location").value = "";
        document.getElementById("salary").value = "";

        loadJobs();
    })
    .catch(err => {
        console.log(err);
        alert("Error Adding Job");
    });
}

// DELETE JOB
function deleteJob(id) {
    fetch(`${API}/${id}`, {
        method: "DELETE"
    }).then(() => loadJobs());
}

// EDIT JOB
function editJob(id, title, company, location, salary) {

    let job = {
        title: prompt("Title", title),
        company: prompt("Company", company),
        location: prompt("Location", location),
        salary: prompt("Salary", salary)
    };

    fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job)
    }).then(() => loadJobs());
}

// JOB DETAILS
function showJob(title, company, location, salary) {
    alert(
        "JOB DETAILS\n\n" +
        "Title: " + title + "\n" +
        "Company: " + company + "\n" +
        "Location: " + location + "\n" +
        "Salary: " + salary
    );
}

// ON LOAD
loadJobs();
function applyJob(jobTitle) {

    let candidateName = prompt("Enter Your Name");
    let email = prompt("Enter Your Email");

    let application = {
        candidateName: candidateName,
        email: email,
        jobTitle: jobTitle
    };

    console.log(application);

    fetch("http://localhost:8081/applications", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(application)
    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Failed");
        }

        return response.json();
    })
    .then(data => {
        console.log(data);
        alert("Applied Successfully");
    })
    .catch(error => {
        console.log(error);
        alert("Application Failed");
    });
}
function searchJobs() {

    let input = document.getElementById("search").value.toLowerCase();

    let jobs = document.getElementsByClassName("job");

    for (let i = 0; i < jobs.length; i++) {

        let text = jobs[i].innerText.toLowerCase();

        if (text.includes(input)) {
            jobs[i].style.display = "block";
        } else {
            jobs[i].style.display = "none";
        }
    }
}