import { db } from "./firebase.js";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const tbody = document.getElementById("list");

onSnapshot(collection(db, "violations"), (snapshot) => {
  tbody.innerHTML = "";

  if (snapshot.empty) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" class="empty">
          Chưa có dữ liệu vi phạm
        </td>
      </tr>
    `;
    return;
  }

  snapshot.forEach(d => {
    const v = d.data();

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${v.maSV}</td>
      <td>${v.hoTen}</td>
      <td>${v.lop}</td>
      <td>${v.khoaHoc}</td>
      <td>${v.khoa}</td>
      <td>${v.ngay}</td>
      <td>${v.buoi}</td>
      <td>${v.vipham}</td>
      <td>
        <button class="btn-delete" data-id="${d.id}">X</button>
      </td>
    `;

    tbody.appendChild(tr); // 🔥 BẮT BUỘC
  });

  attachDeleteEvents();
});

function attachDeleteEvents() {
  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.id;

      if (!confirm("Bạn có chắc muốn xóa vi phạm này?")) return;

      await deleteDoc(doc(db, "violations", id));
    };
  });
}
