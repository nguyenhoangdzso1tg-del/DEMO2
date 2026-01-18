import {
  addDoc,
  collection
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { db } from "./firebase.js";

export async function sendViolations(violationList) {
  for (const v of violationList) {
    await addDoc(collection(db, "violations"), {
      maSV: v["Mã SV"],
      hoTen: v["Họ tên"],
      lop: v["Lớp"],
      khoaHoc: v["Khóa"],
      khoa: v["Khoa"],
      ngay: v["Ngày"],
      buoi: v["Buổi"],
      vipham: v["Vi phạm"],
      createdAt: new Date()
    });
  }
}
