// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    initializeModal();
    initializeForms();
    initializeMobileMenu();
});

// Menu mobile
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fermer le menu mobile lors du clic sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Filtres du catalogue
function initializeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filtrer les produits
            productCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Modal de commande
function initializeModal() {
    const modal = document.getElementById('orderModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Ouvrir le modal de commande
function openOrderForm(productName) {
    const modal = document.getElementById('orderModal');
    const productNameSpan = document.getElementById('productName');
    
    productNameSpan.textContent = productName;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Animation d'apparition
    const modalContent = document.querySelector('.modal-content');
    modalContent.style.transform = 'scale(0.7)';
    modalContent.style.opacity = '0';
    
    setTimeout(() => {
        modalContent.style.transition = 'all 0.3s ease';
        modalContent.style.transform = 'scale(1)';
        modalContent.style.opacity = '1';
    }, 10);
}

// Formulaires
function initializeForms() {
    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm();
        });
    }
    
    // Formulaire de commande
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleOrderForm();
        });
    }
}

// Gestion du formulaire de contact
function handleContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !message) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    // Simuler l'envoi du message
    showNotification('Votre message a été envoyé avec succès !', 'success');
    
    // Réinitialiser le formulaire
    document.getElementById('contactForm').reset();
    
    // En réalité, ici vous intégreriez un service d'envoi d'email
    // comme EmailJS, Formspree, ou votre propre backend
}

// Gestion du formulaire de commande
function handleOrderForm() {
    const name = document.getElementById('orderName').value;
    const phone = document.getElementById('orderPhone').value;
    const size = document.getElementById('orderSize').value;
    const message = document.getElementById('orderMessage').value;
    const productName = document.getElementById('productName').textContent;
    
    if (!name || !phone || !size) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }
    
    // Créer le message WhatsApp ou SMS
    const orderMessage = `Nouvelle commande de ${name}\n\nProduit: ${productName}\nTaille: ${size}\nTéléphone: ${phone}\n\nMessage: ${message || 'Aucun message complémentaire'}`;
    
    // Ouvrir WhatsApp avec le message pré-rempli
    const phoneNumber = '33658620301'; // Numéro sans le +
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderMessage)}`;
    
    // Alternative: créer un lien mailto
    const emailSubject = `Commande ${productName}`;
    const emailBody = orderMessage;
    const emailUrl = `debruyneilyes459@gmail.com=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Essayer d'ouvrir WhatsApp, sinon proposer l'email
    if (navigator.userAgent.match(/Mobile/)) {
        window.open(whatsappUrl, '_blank');
    } else {
        // Sur desktop, proposer le choix
        if (confirm('Voulez-vous envoyer votre commande via WhatsApp ? Cliquez sur Annuler pour utiliser l\'email.')) {
            window.open(whatsappUrl, '_blank');
        } else {
            window.open(emailUrl);
        }
    }
    
    showNotification('Votre commande a été préparée !', 'success');
    
    // Fermer le modal
    document.getElementById('orderModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Réinitialiser le formulaire
    document.getElementById('orderForm').reset();
}

// Système de notifications
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Ajouter les styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        border-radius: 10px;
        padding: 1rem 1.5rem;
        z-index: 3000;
        max-width: 300px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Ajouter au DOM
    document.body.appendChild(notification);
    
    // Animer l'apparition
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Gérer la fermeture
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
    `;
    
    closeBtn.addEventListener('click', function() {
        removeNotification(notification);
    });
    
    // Auto-fermeture après 5 secondes
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Fonction utilitaire pour les appels téléphoniques
function makePhoneCall() {
    window.location.href = 'tel:+33658620301';
}

// Smooth scroll pour les liens internes
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Gestion des erreurs de chargement d'images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Image de fallback en cas d'erreur
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjhEN0RBIi8+CjxyZWN0IHg9IjE1MCIgeT0iMTEwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjgwIiByeD0iMTAiIGZpbGw9IiNENEFGMzciLz4KPHN2Zz4K';
            this.alt = 'Image non disponible';
        });
    });
});

// Optimisation des performances
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', debounce(() => {
    // Réajuster les éléments si nécessaire
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}, 250));

// Gestion de la navigation au clavier (accessibilité)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('orderModal');
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Message de bienvenue (optionnel)
console.log('🌸 Bienvenue sur le site de Virginie Style ! 🌸');
console.log('Site développé avec HTML, CSS et JavaScript pur.');