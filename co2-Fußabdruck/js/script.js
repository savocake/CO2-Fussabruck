
const emissionsData = [
    { company: "Alpha Energy", country: "Deutschland", sector: "Energie", emissions: 75.2, year: 2024 },
    { company: "Beta Automotive", country: "Frankreich", sector: "Transport", emissions: 56.8, year: 2024 },
    { company: "Gamma Steel", country: "China", sector: "Industrie", emissions: 120.3, year: 2024 },
    { company: "Delta Mining", country: "Australien", sector: "Bergbau", emissions: 85.1, year: 2024 },
    { company: "Epsilon Tech", country: "USA", sector: "Technologie", emissions: 22.4, year: 2024 },
    { company: "Zeta Logistics", country: "Brasilien", sector: "Transport", emissions: 33.5, year: 2024 },
    { company: "Eta Chemical", country: "Indien", sector: "Chemie", emissions: 68.9, year: 2024 },
    { company: "Theta Farming", country: "Kanada", sector: "Landwirtschaft", emissions: 15.7, year: 2024 },
    { company: "Iota Cement", country: "Südafrika", sector: "Industrie", emissions: 40.2, year: 2024 },
    { company: "Kappa Oil", country: "Saudi‑Arabien", sector: "Energie", emissions: 150.6, year: 2024 },
    { company: "Lambda Textiles", country: "Bangladesch", sector: "Herstellung", emissions: 28.1, year: 2024 },
    { company: "Mu Shipping", country: "Niederlande", sector: "Transport", emissions: 47.8, year: 2024 },
    { company: "Nu Metals", country: "Russland", sector: "Industrie", emissions: 73.0, year: 2024 },
    { company: "Xi Electronics", country: "Japan", sector: "Technologie", emissions: 31.5, year: 2024 },
    { company: "Omikron Airlines", country: "Vereinigtes Königreich", sector: "Transport", emissions: 60.4, year: 2024 },
    { company: "Pi Agriculture", country: "Argentinien", sector: "Landwirtschaft", emissions: 18.9, year: 2024 },
    { company: "Rho Coal", country: "Polen", sector: "Energie", emissions: 82.3, year: 2024 },
    { company: "Sigma Plastics", country: "Indonesien", sector: "Chemie", emissions: 29.7, year: 2024 },
    { company: "Tau Cement", country: "Spanien", sector: "Industrie", emissions: 35.6, year: 2024 },
    { company: "Upsilon Foods", country: "Italien", sector: "Herstellung", emissions: 23.9, year: 2024 }
];

function sanitizeInput(input) {
    return input.replace(/<[^>]*>?/gm, "");
}

$(document).ready(function () {
    const tableBody = $('#emissionTable tbody');
    emissionsData.forEach(item => {
        const row = `<tr>
            <td>${item.company}</td>
            <td>${item.country}</td>
            <td>${item.sector}</td>
            <td>${item.emissions.toFixed(1)}</td>
            <td>${item.year}</td>
        </tr>`;
        tableBody.append(row);
    });

    const table = $('#emissionTable').DataTable({
        language: {
            url: 'https://cdn.datatables.net/plug-ins/1.13.6/i18n/de-DE.json'
        },
        order: [[3, 'desc']],
        responsive: true
    });

    const searchInput = $('#emissionTable_filter input');
    searchInput.on('input', function () {
        const sanitized = sanitizeInput($(this).val());
        if (sanitized !== $(this).val()) {
            $(this).val(sanitized);
        }
    });
});