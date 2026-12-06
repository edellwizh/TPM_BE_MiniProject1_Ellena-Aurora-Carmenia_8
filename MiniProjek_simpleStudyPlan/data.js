
// Menyimpan data aktivitas belajar
let studyList = [];

// Menambahkan aktivitas belajar
export const addStudy = (study) => {
    studyList.push(study);
};

// Mengambil semua data aktivitas belajar
export const getStudies = () => {
    return studyList;
};
