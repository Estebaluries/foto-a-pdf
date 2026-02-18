// =====================================
// EVENTO PRINCIPAL - GENERAR ZIP
// =====================================

document.getElementById('convertBtn').addEventListener('click', async function () {

    const fileInput = document.getElementById('imageInput');
    const files = fileInput.files;
    const mode = document.getElementById("modeSelect").value;

    if (files.length === 0) {
        alert('Por favor, selecciona al menos una imagen');
        return;
    }

    const { jsPDF } = window.jspdf;
    const zip = new JSZip();

    try {

        // ============================
        // PDF COMBINADO
        // ============================

        if (mode === "combined" || mode === "both") {

            const combinedPDF = new jsPDF();

            for (let i = 0; i < files.length; i++) {

                const imgData = await readFileAsDataURL(files[i]);
                const img = await loadImage(imgData);

                if (i !== 0) {
                    combinedPDF.addPage();
                }

                addImageToPDF(combinedPDF, img, imgData);
            }

            const combinedBlob = combinedPDF.output("blob");
            zip.file("documento_completo.pdf", combinedBlob);
        }

        // ============================
        // PDFs INDIVIDUALES
        // ============================

        if (mode === "individual" || mode === "both") {

            for (let i = 0; i < files.length; i++) {

                const imgData = await readFileAsDataURL(files[i]);
                const img = await loadImage(imgData);

                const singlePDF = new jsPDF();
                addImageToPDF(singlePDF, img, imgData);

                const singleBlob = singlePDF.output("blob");
                zip.file(`imagen_${i + 1}.pdf`, singleBlob);
            }
        }

        // ============================
        // GENERAR ZIP FINAL
        // ============================

        const zipBlob = await zip.generateAsync({ type: "blob" });

        // Descargar
        saveAs(zipBlob, "documentos.zip");

        // Guardar referencia para compartir
        window.lastGeneratedZip = zipBlob;

        // Mostrar botón compartir
        const shareBtn = document.getElementById("shareBtn");
        shareBtn.style.display = "block";

        updateOutput("✅ ZIP generado correctamente.");

    } catch (error) {
        console.error("Error al generar documentos:", error);
        alert("Ocurrió un error al generar los documentos.");
    }

});


// =====================================
// FUNCIONES AUXILIARES
// =====================================

function readFileAsDataURL(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
    });
}

function loadImage(dataUrl) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.src = dataUrl;
    });
}

function addImageToPDF(pdf, img, imgData) {

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    let width = pdfWidth - 10;
    let height = (img.height / img.width) * width;

    if (height > pdfHeight - 10) {
        height = pdfHeight - 10;
        width = (img.width / img.height) * height;
    }

    const x = (pdfWidth - width) / 2;
    const y = (pdfHeight - height) / 2;

    pdf.addImage(imgData, 'JPEG', x, y, width, height);
}

function updateOutput(message) {
    document.getElementById("output").innerHTML = `<p>${message}</p>`;
}


// =====================================
// FLUJO SECUENCIAL UI
// =====================================

const modeSelect = document.getElementById("modeSelect");
const fileInput = document.getElementById("imageInput");
const convertBtn = document.getElementById("convertBtn");

// Paso 1 - Selección tipo ZIP
modeSelect.addEventListener("change", function () {

    if (modeSelect.value) {
        fileInput.disabled = false;
        fileInput.classList.add("active-step");
    }
});

// Paso 2 - Selección imágenes
fileInput.addEventListener("change", function () {

    if (fileInput.files.length > 0) {
        convertBtn.disabled = false;
        convertBtn.classList.add("active-step");
    } else {
        convertBtn.disabled = true;
        convertBtn.classList.remove("active-step");
    }
});


// =====================================
// BOTÓN COMPARTIR (Web Share API)
// =====================================

const shareBtn = document.getElementById("shareBtn");

shareBtn.addEventListener("click", async function () {

    if (!window.lastGeneratedZip) {
        alert("Primero genera un ZIP.");
        return;
    }

    const file = new File(
        [window.lastGeneratedZip],
        "documentos.zip",
        { type: "application/zip" }
    );

    if (navigator.canShare && navigator.canShare({ files: [file] })) {

        try {
            await navigator.share({
                files: [file],
                title: "Documentos PDF",
                text: "Te comparto los documentos generados."
            });
        } catch (error) {
            console.log("Compartir cancelado o error:", error);
        }

    } else {
        alert("Tu navegador no soporta compartir archivos directamente.");
    }

});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('service-worker.js')

            .then(function (registration) {
                console.log('Service Worker registrado:', registration.scope);
            })
            .catch(function (error) {
                console.log('Error registrando Service Worker:', error);
            });
    });
}
