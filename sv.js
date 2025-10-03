
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


let classes = [
  { maLop: "L01", tenLop: "CNTT 1" },
  { maLop: "L02", tenLop: "CNTT 2" }
];

let students = [
  { maSV: "SV01", ten: "Nguyen Van A", diemLT: 8, diemTH: 9, moTa: "Chăm học", danhGia: "Giỏi", lop: "L01" },
  { maSV: "SV02", ten: "Tran Thi B", diemLT: 7, diemTH: 8, moTa: "Cần cố gắng", danhGia: "Khá", lop: "L02" }
];


app.get("/", (req, res) => {
  res.render("students", { students, classes });
});e

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const sv = req.body;
  students.push(sv);
  res.json({ message: "Thêm sinh viên thành công!", data: sv });
});


app.put("/students/:maSV", (req, res) => {
  const { maSV } = req.params;
  const index = students.findIndex(sv => sv.maSV === maSV);

  if (index !== -1) {
    students[index] = { ...students[index], ...req.body };
    res.json({ message: "Cập nhật thành công!", data: students[index] });
  } else {
    res.status(404).json({ message: "Không tìm thấy sinh viên!" });
  }
});

app.delete("/students/:maSV", (req, res) => {
  const { maSV } = req.params;
  const index = students.findIndex(sv => sv.maSV === maSV);

  if (index !== -1) {
    const deleted = students.splice(index, 1);
    res.json({ message: "Xóa thành công!", data: deleted });
  } else {
    res.status(404).json({ message: "Không tìm thấy sinh viên!" });
  }
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});