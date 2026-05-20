document.addEventListener('DOMContentLoaded', () => {
    // Gestion des Onglets (Tabs)
    const buttons = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.content-section');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Désactiver les boutons et masquer les sections
            buttons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Activer l'onglet cliqué
            button.classList.add('active');

            // Afficher la section correspondante
            const targetId = button.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Gestion des clics sur "Voir le projet"
    const projectButtons = document.querySelectorAll('.btn-project');
    projectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.getAttribute('href') === '#') {
                e.preventDefault();
                alert("Action : Ouverture du projet ou d'une fenêtre modale !");
            }
        });
    });
});