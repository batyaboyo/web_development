// assets/js/products.js
document.addEventListener('DOMContentLoaded', function() {
    // Products Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');
    const noProductsMessage = document.getElementById('no-products-message');
    const productSearch = document.getElementById('product-search');
    
    // Initialize all products visible
    function showAllProducts() {
        productItems.forEach(item => {
            item.style.display = 'flex';
        });
        if (noProductsMessage) {
            noProductsMessage.style.display = 'none';
        }
    }
    
    // Check if there are any visible products
    function checkVisibleProducts() {
        let visibleCount = 0;
        
        productItems.forEach(item => {
            if (item.style.display !== 'none') {
                visibleCount++;
            }
        });
        
        if (visibleCount === 0 && noProductsMessage) {
            noProductsMessage.style.display = 'block';
        } else if (noProductsMessage) {
            noProductsMessage.style.display = 'none';
        }
    }
    
    // Filter products by category
    function filterProducts(category) {
        productItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
        
        checkVisibleProducts();
    }
    
    // Set active filter button
    function setActiveButton(target) {
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        target.classList.add('active');
    }
    
    // Filter button click event
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.dataset.filter;
                setActiveButton(this);
                filterProducts(category);
                
                // Clear search input
                if (productSearch) {
                    productSearch.value = '';
                }
            });
        });
    }
    
    // Search functionality
    if (productSearch) {
        productSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                // If search is empty, respect current category filter
                const activeFilter = document.querySelector('.filter-btn.active');
                if (activeFilter) {
                    filterProducts(activeFilter.dataset.filter);
                } else {
                    showAllProducts();
                }
                return;
            }
            
            // Reset filter buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Filter by search term
            productItems.forEach(item => {
                const productName = item.querySelector('h3').textContent.toLowerCase();
                const productDesc = item.querySelector('p').textContent.toLowerCase();
                
                if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
            
            checkVisibleProducts();
        });
    }
    
    // Initialize
    showAllProducts();
});
