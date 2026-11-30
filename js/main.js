class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.#name = name;

    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // Grade 1
  set grade1(value) {
    if (value === "" || value === null || value === undefined) {
      throw new Error("درجة المادة الأولى مطلوبة");
    }

    value = Number(value);

    if (value < 0 || value > 100 || isNaN(value)) {
      throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
    }

    this.#grade1 = value;
  }

  get grade1() {
    return this.#grade1;
  }

  // Grade 2
  set grade2(value) {
    if (value === "" || value === null || value === undefined) {
      throw new Error("درجة المادة الثانية مطلوبة");
    }

    value = Number(value);

    if (value < 0 || value > 100 || isNaN(value)) {
      throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
    }

    this.#grade2 = value;
  }

  get grade2() {
    return this.#grade2;
  }

  // Grade 3
  set grade3(value) {
    if (value === "" || value === null || value === undefined) {
      throw new Error("درجة المادة الثالثة مطلوبة");
    }

    value = Number(value);

    if (value < 0 || value > 100 || isNaN(value)) {
      throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
    }

    this.#grade3 = value;
  }

  get grade3() {
    return this.#grade3;
  }

  // Attendance
  set attendance(value) {
    if (value === "" || value === null || value === undefined) {
      throw new Error("نسبة الحضور مطلوبة");
    }

    value = Number(value);

    if (value < 0 || value > 100 || isNaN(value)) {
      throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
    }

    this.#attendance = value;
  }

  get attendance() {
    return this.#attendance;
  }

  get name() {
    return this.#name;
  }

  // Calculate average
  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// Array to store students
const studentsList = [];

// Get elements from HTML
const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// Hide error message
function hideError() {
  errorBox.innerHTML = "";
  errorBox.classList.add("d-none");
}

// Show error message
function showError(message) {
  errorBox.innerHTML = message;
  errorBox.classList.remove("d-none");
}

// Clear inputs
function clearInputs() {
  nameInput.value = "";
  grade1Input.value = "";
  grade2Input.value = "";
  grade3Input.value = "";
  attendanceInput.value = "";
}

// Add student
addStudentBtn.onclick = function () {
  hideError();

  try {
    const name = nameInput.value.trim();

    if (name === "") {
      throw new Error("من فضلك أدخل اسم الطالب");
    }

    const student = new Student(
      name,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);

    studentsBox.innerHTML = studentsList.map((student, index) => `
      <div class="student-item">
        <strong>${index + 1} - ${student.name}</strong>
        <p>
          درجات الطالب:
          ${student.grade1} - ${student.grade2} - ${student.grade3}
        </p>
        <p>الحضور: ${student.attendance}%</p>
        <span class="badge bg-primary">
          المتوسط: ${student.average.toFixed(2)}
        </span>
      </div>
    `).join("");

    clearInputs();

  } catch (error) {
    showError(error.message);
  }
};

// Mercy Committee
mercyBtn.onclick = function () {
  hideError();

  // Filter students with average between 40 and 49
  const strugglingStudents = studentsList.filter(student =>
    student.average >= 40 && student.average <= 49
  );

  // Check if there are struggling students
  if (strugglingStudents.length === 0) {
    reportBox.innerHTML = `
      <div class="alert alert-info">
        لا يوجد طلاب متعثرين
      </div>
    `;
    return;
  }

  // Add 5 mercy marks using map
  const studentsAfterMercy = strugglingStudents.map(student => {
    return {
      name: student.name,
      average: student.average,
      newAverage: student.average + 5
    };
  });

  // Calculate general average using reduce
  const total = studentsAfterMercy.reduce((sum, student) => {
    return sum + student.newAverage;
  }, 0);

  const generalAverage = total / studentsAfterMercy.length;

  // Display report
  reportBox.innerHTML = `
    <h5>تقرير لجنة الرأفة</h5>

    <p>
      عدد الطلاب المتعثرين:
      <strong>${studentsAfterMercy.length}</strong>
    </p>

    <ul class="list-group mb-3">
      ${studentsAfterMercy.map(student => `
        <li class="list-group-item">
          ${student.name}
          - قبل الرأفة: ${student.average.toFixed(2)}
          - بعد الرأفة: ${student.newAverage.toFixed(2)}
        </li>
      `).join("")}
    </ul>

    <p>
      المتوسط العام بعد الرأفة:
      <strong>${generalAverage.toFixed(2)}</strong>
    </p>
  `;
};