// ==========================================
// VITALTRACK
// Gestion des patients et constantes
// ==========================================


// ==========================================
// DONNÉES
// ==========================================

let patients =
    JSON.parse(localStorage.getItem("vitaltrackPatients")) || [];

let currentPatientId = null;


// ==========================================
// ELEMENTS
// ==========================================

const homePage =
    document.getElementById("homePage");

const patientPage =
    document.getElementById("patientPage");

const patientsList =
    document.getElementById("patientsList");

const patientCount =
    document.getElementById("patientCount");

const measureCount =
    document.getElementById("measureCount");

const patientModal =
    document.getElementById("patientModal");

const measureModal =
    document.getElementById("measureModal");

const patientForm =
    document.getElementById("patientForm");

const measureForm =
    document.getElementById("measureForm");


// ==========================================
// OUVRIR MODAL PATIENT
// ==========================================

function openPatientModal() {

    patientModal.classList.add("show");

}


// ==========================================
// FERMER MODAL PATIENT
// ==========================================

function closePatientModal() {

    patientModal.classList.remove("show");

}


// ==========================================
// OUVRIR MODAL MESURE
// ==========================================

function openMeasureModal() {

    measureModal.classList.add("show");

}


// ==========================================
// FERMER MODAL MESURE
// ==========================================

function closeMeasureModal() {

    measureModal.classList.remove("show");

}


// ==========================================
// BOUTONS
// ==========================================

document
    .getElementById("addPatientBtn")
    .addEventListener("click", openPatientModal);


document
    .getElementById("navAddBtn")
    .addEventListener("click", openPatientModal);


document
    .getElementById("closeModal")
    .addEventListener("click", closePatientModal);


document
    .getElementById("closeMeasureModal")
    .addEventListener("click", closeMeasureModal);


document
    .getElementById("newMeasureBtn")
    .addEventListener("click", openMeasureModal);


// ==========================================
// FERMER LES MODALS EN CLIQUANT À CÔTÉ
// ==========================================

patientModal.addEventListener("click", function(event) {

    if (event.target === patientModal) {

        closePatientModal();

    }

});


measureModal.addEventListener("click", function(event) {

    if (event.target === measureModal) {

        closeMeasureModal();

    }

});


// ==========================================
// AJOUTER UN PATIENT
// ==========================================

patientForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document
            .getElementById("patientName")
            .value
            .trim();


    const age =
        document
            .getElementById("patientAge")
            .value;


    const sex =
        document
            .getElementById("patientSex")
            .value;


    const patient = {

        id: Date.now(),

        name: name,

        age: age,

        sex: sex,

        measures: []

    };


    patients.unshift(patient);


    savePatients();


    patientForm.reset();


    closePatientModal();


    renderPatients();

});


// ==========================================
// SAUVEGARDER
// ==========================================

function savePatients() {

    localStorage.setItem(
        "vitaltrackPatients",
        JSON.stringify(patients)
    );

}


// ==========================================
// AFFICHER LES PATIENTS
// ==========================================

function renderPatients() {

    patientCount.textContent =
        patients.length;


    let totalMeasures = 0;


    patients.forEach(function(patient) {

        totalMeasures +=
            patient.measures.length;

    });


    measureCount.textContent =
        totalMeasures;


    if (patients.length === 0) {

        patientsList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">

                    <i class="fa-solid fa-user-group"></i>

                </div>

                <h4>Aucun patient</h4>

                <p>
                    Ajoutez votre premier patient
                    pour commencer le suivi.
                </p>

            </div>

        `;

        return;

    }


    patientsList.innerHTML = "";


    patients.slice(0, 5).forEach(function(patient) {

        const initials =
            getInitials(patient.name);


        const card =
            document.createElement("div");


        card.className =
            "patient-card";


        card.innerHTML = `

            <div class="patient-avatar">

                ${initials}

            </div>


            <div class="patient-info">

                <strong>
                    ${escapeHTML(patient.name)}
                </strong>

                <span>
                    ${patient.age} ans • ${patient.sex}
                </span>

            </div>


            <i class="fa-solid fa-chevron-right patient-arrow"></i>

        `;


        card.addEventListener(
            "click",
            function() {

                openPatient(patient.id);

            }
        );


        patientsList.appendChild(card);

    });

}


// ==========================================
// OUVRIR FICHE PATIENT
// ==========================================

function openPatient(id) {

    currentPatientId = id;


    const patient =
        patients.find(function(p) {

            return p.id === id;

        });


    if (!patient) return;


    homePage.classList.add("hidden");

    patientPage.classList.remove("hidden");


    document
        .querySelector(".bottom-nav")
        .style.display = "none";


    document
        .getElementById("patientFullName")
        .textContent = patient.name;


    document
        .getElementById("patientDetails")
        .textContent =
            `${patient.age} ans • ${patient.sex}`;


    document
        .getElementById("patientAvatar")
        .textContent =
            getInitials(patient.name);


    renderPatientMeasures(patient);

}


// ==========================================
// RETOUR ACCUEIL
// ==========================================

document
    .getElementById("backHome")
    .addEventListener("click", function() {

        patientPage.classList.add("hidden");

        homePage.classList.remove("hidden");


        document
            .querySelector(".bottom-nav")
            .style.display = "flex";


        currentPatientId = null;


        renderPatients();

    });


// ==========================================
// AFFICHER CONSTANTES
// ==========================================

function renderPatientMeasures(patient) {

    const last =
        patient.measures.length > 0
            ? patient.measures[0]
            : null;


    if (!last) {

        document
            .getElementById("bloodPressure")
            .textContent = "—";


        document
            .getElementById("heartRate")
            .textContent = "—";


        document
            .getElementById("oxygen")
            .textContent = "—";


        document
            .getElementById("temperature")
            .textContent = "—";


        document
            .getElementById("respiratoryRate")
            .textContent = "—";


        document
            .getElementById("lastMeasureDate")
            .textContent = "Aucune mesure";


    } else {

        document
            .getElementById("bloodPressure")
            .textContent =
                `${last.systolic}/${last.diastolic}`;


        document
            .getElementById("heartRate")
            .textContent =
                last.heartRate;


        document
            .getElementById("oxygen")
            .textContent =
                last.oxygen;


        document
            .getElementById("temperature")
            .textContent =
                last.temperature;


        document
            .getElementById("respiratoryRate")
            .textContent =
                last.respiratory;


        document
            .getElementById("lastMeasureDate")
            .textContent =
                formatDate(last.date);

    }


    renderHistory(patient);

}


// ==========================================
// AJOUTER UNE MESURE
// ==========================================

measureForm.addEventListener("submit", function(event) {

    event.preventDefault();


    if (currentPatientId === null) {

        return;

    }


    const patient =
        patients.find(function(p) {

            return p.id === currentPatientId;

        });


    if (!patient) return;


    const measure = {

        id: Date.now(),

        systolic:
            document
                .getElementById("systolic")
                .value,

        diastolic:
            document
                .getElementById("diastolic")
                .value,

        heartRate:
            document
                .getElementById("heartRateInput")
                .value,

        oxygen:
            document
                .getElementById("oxygenInput")
                .value,

        temperature:
            document
                .getElementById("temperatureInput")
                .value,

        respiratory:
            document
                .getElementById("respiratoryInput")
                .value,

        date: new Date().toISOString()

    };


    patient.measures.unshift(measure);


    savePatients();


    measureForm.reset();


    closeMeasureModal();


    renderPatientMeasures(patient);


    renderPatients();

});


// ==========================================
// HISTORIQUE
// ==========================================

function renderHistory(patient) {

    const history =
        document.getElementById("historyList");


    if (patient.measures.length === 0) {

        history.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">

                    <i class="fa-solid fa-chart-line"></i>

                </div>

                <h4>Aucune mesure</h4>

                <p>
                    Les constantes enregistrées
                    apparaîtront ici.
                </p>

            </div>

        `;

        return;

    }


    history.innerHTML = "";


    patient.measures.forEach(function(measure) {

        const card =
            document.createElement("div");


        card.className =
            "history-card";


        card.innerHTML = `

            <div class="history-date">

                <strong>
                    ${formatDate(measure.date)}
                </strong>

                <span>
                    ${formatTime(measure.date)}
                </span>

            </div>


            <div class="history-values">

                <div class="history-value">
                    TA ${measure.systolic}/${measure.diastolic}
                </div>

                <div class="history-value">
                    FC ${measure.heartRate}
                </div>

                <div class="history-value">
                    SpO₂ ${measure.oxygen}%
                </div>

                <div class="history-value">
                    T° ${measure.temperature}°C
                </div>

                <div class="history-value">
                    FR ${measure.respiratory}
                </div>

            </div>

        `;


        history.appendChild(card);

    });

}


// ==========================================
// INITIALISATION
// ==========================================

renderPatients();


// ==========================================
// UTILITAIRES
// ==========================================

function getInitials(name) {

    return name
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

}


function formatDate(date) {

    return new Date(date).toLocaleDateString(
        "fr-FR",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );

}


function formatTime(date) {

    return new Date(date).toLocaleTimeString(
        "fr-FR",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}