 const API = "http://localhost:5000/api/expenses";
const params = new URLSearchParams(window.location.search);
const group = params.get("group");

document.getElementById("groupTitle").innerText = "Group: " + group;

async function loadExpenses() {
  const res = await fetch(`${API}/${group}`);
  const data = await res.json();

  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  data.forEach(e => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div class="title">${e.description}</div>
      <div class="amount">₹${e.amount}</div>
      <div class="paidby">Paid by: ${e.paidBy}</div>
      <div>Members: ${e.splitBetween.join(", ")}</div>
      ${e.upi ? `<canvas id="qr-${e._id}"></canvas>` : `<i>No UPI ID provided</i>`}
    `;
    list.appendChild(div);

    // ✅ Generate QR only if UPI present
    if (e.upi) {
      const upiUrl = `upi://pay?pa=${e.upi}&pn=${e.paidBy}&am=${e.amount}&cu=INR`;
      QRCode.toCanvas(document.getElementById(`qr-${e._id}`), upiUrl, err => {
        if (err) console.error(err);
      });
    }
  });
}

async function addExpense() {
  const desc = document.getElementById("desc").value;
  const amt = document.getElementById("amt").value;
  const paidBy = document.getElementById("paidBy").value;
  const upi = document.getElementById("upi").value;
  const members = document.getElementById("members").value.split(",");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      group,
      description: desc,
      amount: amt,
      paidBy,
      upi,
      splitBetween: members
    })
  });

  loadExpenses();
}

loadExpenses();
