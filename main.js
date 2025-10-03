const tableBody = document.querySelector("#studentTable tbody");
const form = document.querySelector("#studentForm");

async function loadStudents() {
  const res = await fetch("/students");
  const data = await res.json();

  tableBody.innerHTML = "";
  data.forEach(sv => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${sv.maSV}</td>
      <td>${sv.ten}</td>
      <td>${sv.diemLT}</td>
      <td>${sv.diemTH}</td>
      <td>${sv.moTa}</td>
      <td>${sv.danhGia}</td>
      <td>${sv.lop}</td>
      <td><button class="delete-btn" onclick="deleteStudent('${sv.maSV}')">Xóa</button></td>
    `;
    tableBody.appendChild(row);
  });
}


form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const sv = {
    maSV: document.querySelector("#maSV").value,
    ten: document.querySelector("#ten").value,
    diemLT: +document.querySelector("#diemLT").value,
    diemTH: +document.querySelector("#diemTH").value,
    moTa: document.querySelector("#moTa").value,
    danhGia: document.querySelector("#danhGia").value,
    lop: document.querySelector("#lop").value
  };

  await fetch("/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sv)
  });

  form.reset();
  loadStudents();
});


async function deleteStudent(maSV) {
  if (confirm("Bạn có chắc muốn xóa sinh viên này?")) {
    await fetch(`/students/${maSV}`, { method: "DELETE" });
    loadStudents();
  }
}


loadStudents();
