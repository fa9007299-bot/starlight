/* =====================================================
   ARINCE - Payment Integration
   Razorpay (India) + Stripe (International)
   ===================================================== */

(function() {
    'use strict';

    /* =====================================================
       Configuration
       IMPORTANT: Replace with your actual keys before production
       ===================================================== */
    const CONFIG = {
        // Stripe Configuration
        // Replace with your Stripe publishable key
        stripe: {
            publishableKey: 'pk_test_XXXXXXXXXXXXXXXXXXXXXXXX', // REPLACE WITH YOUR KEY
            currency: 'usd',
            locale: 'auto'
        },

        // Razorpay Configuration
        // Replace with your Razorpay key
        razorpay: {
            keyId: 'rzp_test_XXXXXXXXXXXXXXXX', // REPLACE WITH YOUR KEY
            currency: 'INR',
            exchangeRate: 83 // USD to INR approximate rate
        },

        // Business Details
        business: {
            name: 'Arince Consulting',
            description: 'Enterprise Consulting Services',
            logo: 'assets/logo.png',
            email: 'payments@arince.io'
        }
    };

    /* =====================================================
       DOM Elements
       ===================================================== */
    const modal = document.getElementById('payment-modal');
    const modalPlan = document.getElementById('modal-plan');
    const modalAmount = document.getElementById('modal-amount');
    const pricingBtns = document.querySelectorAll('.pricing-btn');
    const stripeBtn = document.getElementById('stripe-pay');
    const razorpayBtn = document.getElementById('razorpay-pay');
    const modalClose = modal ? modal.querySelector('.modal-close') : null;
    const modalBackdrop = modal ? modal.querySelector('.modal-backdrop') : null;

    let selectedPlan = null;
    let selectedAmount = 0;

    /* =====================================================
       Modal Functions
       ===================================================== */
    function openModal(plan, amount) {
        if (!modal) return;

        selectedPlan = plan;
        selectedAmount = amount;

        // Update modal content
        if (modalPlan) {
            modalPlan.textContent = capitalizeFirst(plan);
        }
        if (modalAmount) {
            modalAmount.textContent = '$' + amount.toLocaleString() + '/month';
        }

        modal.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeModal() {
        if (!modal) return;

        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
        selectedPlan = null;
        selectedAmount = 0;
    }

    function capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    /* =====================================================
       Stripe Integration
       ===================================================== */
    function initStripePayment() {
        if (!stripeBtn) return;

        stripeBtn.addEventListener('click', async function() {
            if (!selectedAmount) return;

            // Show loading state
            const originalContent = stripeBtn.innerHTML;
            stripeBtn.innerHTML = '<span class="spin">◌</span> Processing...';
            stripeBtn.disabled = true;

            try {
                // In production, this should call your backend to create a Stripe Checkout session
                // The backend would return a session URL to redirect to

                // For demo purposes, showing what the flow would look like:
                console.log('Stripe Payment Initiated:', {
                    plan: selectedPlan,
                    amount: selectedAmount,
                    currency: CONFIG.stripe.currency
                });

                // Simulated redirect (replace with actual Stripe Checkout in production)
                // window.location.href = await createStripeCheckoutSession();

                // Demo: Show success message
                showNotification('Stripe checkout would redirect here. Configure your backend to enable live payments.', 'info');

                /*
                // Production implementation:
                const response = await fetch('/api/create-checkout-session', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        plan: selectedPlan,
                        amount: selectedAmount * 100, // Stripe uses cents
                        currency: CONFIG.stripe.currency
                    })
                });

                const { sessionUrl } = await response.json();
                window.location.href = sessionUrl;
                */

            } catch (error) {
                console.error('Stripe payment error:', error);
                showNotification('Payment initialization failed. Please try again.', 'error');
            } finally {
                stripeBtn.innerHTML = originalContent;
                stripeBtn.disabled = false;
            }
        });
    }

    /* =====================================================
       Razorpay Integration
       ===================================================== */
    function initRazorpayPayment() {
        if (!razorpayBtn) return;

        razorpayBtn.addEventListener('click', function() {
            if (!selectedAmount) return;

            // Convert USD to INR
            const amountInINR = Math.round(selectedAmount * CONFIG.razorpay.exchangeRate);
            const amountInPaise = amountInINR * 100;

            // Show loading state
            const originalContent = razorpayBtn.innerHTML;
            razorpayBtn.innerHTML = '<span class="spin">◌</span> Processing...';
            razorpayBtn.disabled = true;

            try {
                // Check if Razorpay is loaded
                if (typeof Razorpay === 'undefined') {
                    // Load Razorpay script dynamically
                    loadRazorpayScript()
                        .then(function() { openRazorpayCheckout(amountInPaise, amountInINR); })
                        .catch(function(err) {
                            console.error('Failed to load Razorpay:', err);
                            showNotification('Payment system unavailable. Please try again.', 'error');
                        })
                        .finally(function() {
                            razorpayBtn.innerHTML = originalContent;
                            razorpayBtn.disabled = false;
                        });
                } else {
                    openRazorpayCheckout(amountInPaise, amountInINR);
                    razorpayBtn.innerHTML = originalContent;
                    razorpayBtn.disabled = false;
                }
            } catch (error) {
                console.error('Razorpay payment error:', error);
                showNotification('Payment initialization failed. Please try again.', 'error');
                razorpayBtn.innerHTML = originalContent;
                razorpayBtn.disabled = false;
            }
        });
    }

    function loadRazorpayScript() {
        return new Promise(function(resolve, reject) {
            if (typeof Razorpay !== 'undefined') {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    function openRazorpayCheckout(amountInPaise, amountInINR) {
        console.log('Razorpay Payment Initiated:', {
            plan: selectedPlan,
            amount: amountInINR,
            currency: CONFIG.razorpay.currency
        });

        // For demo/test mode - shows what the configuration would be
        // In production, you need a valid Razorpay key
        const options = {
            key: CONFIG.razorpay.keyId,
            amount: amountInPaise,
            currency: CONFIG.razorpay.currency,
            name: CONFIG.business.name,
            description: selectedPlan + ' Plan - ' + CONFIG.business.description,
            image: CONFIG.business.logo,
            handler: function(response) {
                // Handle successful payment
                console.log('Payment successful:', response);
                showNotification('Payment successful! Order ID: ' + response.razorpay_payment_id, 'success');
                closeModal();

                // In production, verify payment on backend:
                // verifyPayment(response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature);
            },
            prefill: {
                name: '',
                email: '',
                contact: ''
            },
            notes: {
                plan: selectedPlan,
                amount_usd: selectedAmount
            },
            theme: {
                color: '#00d991'
            },
            modal: {
                ondismiss: function() {
                    console.log('Payment cancelled by user');
                }
            }
        };

        // Check if using test key and show demo message
        if (CONFIG.razorpay.keyId.includes('test') || CONFIG.razorpay.keyId.includes('XXXX')) {
            showNotification('Demo mode: Configure your Razorpay key to enable live payments. Amount: ₹' + amountInINR.toLocaleString(), 'info');
            return;
        }

        try {
            const rzp = new Razorpay(options);
            rzp.on('payment.failed', function(response) {
                console.error('Payment failed:', response.error);
                showNotification('Payment failed: ' + response.error.description, 'error');
            });
            rzp.open();
        } catch (error) {
            console.error('Razorpay error:', error);
            showNotification('Unable to initialize payment. Please try again.', 'error');
        }
    }

    /* =====================================================
       Notification System
       ===================================================== */
    function showNotification(message, type) {
        type = type || 'info';

        // Remove existing notification
        const existing = document.querySelector('.payment-notification');
        if (existing) {
            existing.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'payment-notification notification-' + type;
        notification.innerHTML = '\
            <div class="notification-content">\
                <span class="notification-icon">' + getNotificationIcon(type) + '</span>\
                <span class="notification-message">' + message + '</span>\
                <button class="notification-close" aria-label="Close">&times;</button>\
            </div>\
        ';

        // Add styles if not already present
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = '\
                .payment-notification {\
                    position: fixed;\
                    top: 100px;\
                    right: 20px;\
                    max-width: 400px;\
                    padding: 16px 20px;\
                    border-radius: 8px;\
                    background: #1f1f1f;\
                    border: 1px solid #3a3a3a;\
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);\
                    z-index: 10000;\
                    animation: slideInRight 0.3s ease;\
                }\
                .notification-info { border-left: 4px solid #3b82f6; }\
                .notification-success { border-left: 4px solid #00d991; }\
                .notification-error { border-left: 4px solid #ef4444; }\
                .notification-content {\
                    display: flex;\
                    align-items: flex-start;\
                    gap: 12px;\
                }\
                .notification-icon {\
                    font-size: 20px;\
                    line-height: 1;\
                }\
                .notification-message {\
                    flex: 1;\
                    font-size: 14px;\
                    color: #e8e8e8;\
                    line-height: 1.5;\
                }\
                .notification-close {\
                    background: none;\
                    border: none;\
                    color: #6a6a6a;\
                    font-size: 20px;\
                    cursor: pointer;\
                    padding: 0;\
                    line-height: 1;\
                }\
                .notification-close:hover { color: #fff; }\
                @keyframes slideInRight {\
                    from { transform: translateX(100%); opacity: 0; }\
                    to { transform: translateX(0); opacity: 1; }\
                }\
                @keyframes slideOutRight {\
                    from { transform: translateX(0); opacity: 1; }\
                    to { transform: translateX(100%); opacity: 0; }\
                }\
            ';
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Close button handler
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(function() { notification.remove(); }, 300);
        });

        // Auto remove after 5 seconds
        setTimeout(function() {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(function() { notification.remove(); }, 300);
            }
        }, 5000);
    }

    function getNotificationIcon(type) {
        switch (type) {
            case 'success': return '✓';
            case 'error': return '✕';
            case 'info': default: return 'ℹ';
        }
    }

    /* =====================================================
       Event Listeners
       ===================================================== */
    function initEventListeners() {
        // Pricing button clicks
        pricingBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const plan = this.getAttribute('data-plan');
                const amount = parseInt(this.getAttribute('data-amount'));

                if (plan && amount) {
                    openModal(plan, amount);
                }
            });
        });

        // Modal close
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        if (modalBackdrop) {
            modalBackdrop.addEventListener('click', closeModal);
        }

        // Escape key to close modal
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    /* =====================================================
       Initialize
       ===================================================== */
    function init() {
        initEventListeners();
        initStripePayment();
        initRazorpayPayment();

        console.log('Payment system initialized');
        console.log('Note: Using demo/test configuration. Replace keys for production.');
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
