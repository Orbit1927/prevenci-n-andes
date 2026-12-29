const btnChecklist = document.getElementById("btn-checklist");
const checklistMsg = document.getElementById("checklist-msg");
const form = document.getElementById("form-diagnostico");
const estadoForm = document.getElementById("estado-form");

btnChecklist?.addEventListener("click", () => {
  if (!checklistMsg) return;
  const estaOculto = checklistMsg.hidden;
  checklistMsg.hidden = !estaOculto;
  btnChecklist.textContent = estaOculto ? "Ocultar checklist" : "Ver checklist rápido";
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(form);
  const empresa = String(datos.get("empresa") || "").trim();
  const area = String(datos.get("area") || "SST");

  if (!estadoForm) return;
  estadoForm.textContent = `Registro listo para "${empresa}" (${area}). Recuerda respaldar tus evidencias en Google Drive.`;
  form.reset();
});