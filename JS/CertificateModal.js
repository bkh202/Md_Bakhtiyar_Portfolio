// Certificate functionality
const certificateLinks = document.querySelectorAll('.certificate-link');
const certificateModal = document.getElementById('certificateModal');
const modalTitle = document.getElementById('modalTitle');
const certificatePreview = document.getElementById('certificatePreview');
const certificateLink = document.getElementById('certificateLink');
const downloadBtn = document.getElementById('downloadBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalClose = document.getElementById('modalClose');

// Certificate data - Replace these with your actual certificate links
const certificateData = {
    sql: {
        title: "SQL – Scalar Academy Certificate",
        viewLink: "https://moonshot.scaler.com/s/li/Ii6vgndZo1", // Replace with actual link
        downloadLink: "https://drive.google.com/file/d/1ybLtFMSHL75KoIUPEM7KE7dyIcIcSGSt/view?usp=drivesdk", // Replace with actual download link
        previewText: "Advanced SQL Certification from Scalar Academy"
    },
    forage: {
        title: "Software Engineering – Forage Certificate",
        viewLink: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/fgHAi6dLhpRsGKyyN/da2T3WZCbMAJD7bNB_fgHAi6dLhpRsGKyyN_8FWNvSPNX2Lf9QHnJ_1749736850573_completion_certificate.pdf", // Replace with actual link
        downloadLink: "https://drive.google.com/file/d/1gMDuunIl2seffKWHpSNeSvzTxfHrYWQv/view?usp=drivesdk", // Replace with actual download link
        previewText: "Software Engineering Job Simulation from Forage"
    },
    ea: {
        title: "Software Engineering – EA Certificate",
        viewLink: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_8FWNvSPNX2Lf9QHnJ_1749308419780_completion_certificate.pdf", // Replace with actual link
        downloadLink: "https://drive.google.com/file/d/1ipCq-iXPO95zbjHamlAZa1ZEFR4ClvCP/view?usp=drivesdk", // Replace with actual download link
        previewText: "Software Engineering Simulation from Electronic Arts"
    }
};

// Add click event to certificate links
certificateLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const certType = this.getAttribute('data-cert');
        const certData = certificateData[certType];
        
        if (certData) {
            // Update modal content
            modalTitle.textContent = certData.title;
            certificateLink.href = certData.viewLink;
            downloadBtn.href = certData.downloadLink;
            
            // Update preview content
            certificatePreview.innerHTML = `
                <div class="certificate-placeholder">
                    <i class="fas fa-certificate"></i>
                    <h4>${certData.title}</h4>
                    <p>${certData.previewText}</p>
                    <a href="${certData.viewLink}" target="_blank" class="certificate-link">
                        <span>View Full Certificate</span>
                        <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            `;
            
            // Show modal
            certificateModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal functionality
function closeCertificateModal() {
    certificateModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Add close event listeners
modalClose.addEventListener('click', closeCertificateModal);
closeModalBtn.addEventListener('click', closeCertificateModal);

// Close modal when clicking outside content
certificateModal.addEventListener('click', function(e) {
    if (e.target === certificateModal) {
        closeCertificateModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && certificateModal.classList.contains('active')) {
        closeCertificateModal();
    }
});