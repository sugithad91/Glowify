const slider = document.getElementById('slider');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

let currentPosition = 0;
const cardsToShow = 4;

nextBtn.addEventListener('click', () => {
    const cardWidth = slider.firstElementChild.offsetWidth + 24; // Width + gap
    currentPosition -= cardWidth * cardsToShow;
    
    // Logic to loop or stop at the end
    slider.style.transform = `translateX(${currentPosition}px)`;
    prevBtn.classList.remove('opacity-0');
});

prevBtn.addEventListener('click', () => {
    const cardWidth = slider.firstElementChild.offsetWidth + 24;
    currentPosition += cardWidth * cardsToShow;
    
    slider.style.transform = `translateX(${currentPosition}px)`;
    if (currentPosition === 0) prevBtn.classList.add('opacity-0');
});


   function changeSlide(index) {
    const slider = document.getElementById('promo-slider');
    // Moves by exactly 50% of the 200% wide container
    slider.style.transform = `translateX(-${index * 50}%)`;
  }


  //conatct q&A
    function toggleFAQ(id) {
    const answer = document.getElementById(`answer-${id}`);
    const arrow = document.getElementById(`arrow-${id}`);
    
    // Check if the answer is currently hidden
    if (answer.style.maxHeight === "0px" || answer.style.maxHeight === "") {
      answer.style.maxHeight = "200px"; // Set to a height large enough for your text
      arrow.style.transform = "rotate(180deg)";
    } else {
      answer.style.maxHeight = "0px";
      arrow.style.transform = "rotate(0deg)";
    }
  }

  //cart

  function changeQty(btn, change) {
    const row = btn.closest('.product-row');
    const qtySpan = row.querySelector('.qty-val');
    const totalSpan = row.querySelector('.item-total');
    const unitPrice = parseInt(row.dataset.price);
    
    let currentQty = parseInt(qtySpan.innerText);
    currentQty = Math.max(1, currentQty + change); // Prevents going below 1
    
    // Update individual row
    qtySpan.innerText = currentQty;
    totalSpan.innerText = `Price: ₹${unitPrice * currentQty}`;
    
    updateSummary();
}

function updateSummary() {
    let subtotal = 0;
    let itemCount = 0;
    
    document.querySelectorAll('.product-row').forEach(row => {
        const qty = parseInt(row.querySelector('.qty-val').innerText);
        const unitPrice = parseInt(row.dataset.price);
        subtotal += (qty * unitPrice);
        itemCount += qty;
    });

    const shipping = 50;
    const gst = 50;
    const finalTotal = subtotal + shipping + gst;

    // Update DOM
    document.getElementById('subtotal').innerText = `₹${subtotal}`;
    document.getElementById('final-total').innerText = `₹${finalTotal}`;
    document.getElementById('summary-items').innerText = itemCount;
    document.getElementById('cart-count').innerText = itemCount;
}
//shop filter
function toggleDropdown(listId, arrowId) {
  // 1. Access the arrow element using the ID
  const arrow = document.getElementById(arrowId);
  const list = document.getElementById(listId);

  if (arrow && list) {
    // 2. Toggle the visibility of the list
    list.classList.toggle('hidden');

    // 3. Toggle the rotation class on the arrow
    // This adds/removes the Tailwind 'rotate-180' class
    arrow.classList.toggle('rotate-180');
  }
}
//Product

const productContainer = document.getElementById('product-grid');
let allProducts = [];
let products = fetch('./Assets/js/sample.json')
    .then(response => response.json())
    .then(data => {
        allProducts = data;
        displayProducts(allProducts);})
    .catch(error => console.error('Error fetching data:', error));
 
 


