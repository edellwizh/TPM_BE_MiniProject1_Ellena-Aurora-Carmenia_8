
// Mengambil fungsi dari data.js
import { addStudy, getStudies } from "./data.js";

// Mengambil elemen HTML
const studyForm = document.querySelector("#studyForm");
const studyName = document.querySelector("#studyName");
const category = document.querySelector("#category");
const duration = document.querySelector("#duration");
const taskList = document.querySelector("#taskList");

// Menampilkan data aktivitas belajar
const displayStudies = () => {
    const studies = getStudies();

    // Mengosongkan tampilan sebelumnya
    taskList.textContent = "";

    // Jika belum ada data
    if (studies.length === 0) {
        taskList.textContent = "No study activities yet.";
        return;
    }

    // Menampilkan setiap aktivitas
    studies.forEach((study, index) => {
        const studyItem = document.createElement("div");

        studyItem.textContent = `
            ${index + 1}. ${study.name}
            | Category: ${study.category}
            | Duration: ${study.duration} minutes
        `;

        taskList.appendChild(studyItem);
    });
};

// Menangani pengiriman form
studyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Mengambil nilai dari input
    const name = studyName.value.trim();
    const selectedCategory = category.value;
    const studyDuration = Number(duration.value);

    // Validasi input
    if (name === "" || selectedCategory === "" || studyDuration <= 0) {
        alert("Please complete all fields correctly!");
        return;
    }

    // Membuat objek aktivitas belajar
    const newStudy = {
        name: name,
        category: selectedCategory,
        duration: studyDuration
    };

    // Menambahkan data
    addStudy(newStudy);

    // Menampilkan data terbaru
    displayStudies();

    // Mengosongkan form
    studyForm.reset();
});