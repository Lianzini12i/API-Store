
async function productViewer(currentIndex) {
  let viewer = document.getElementById('product-viewer');
  let prevBtn = document.getElementById('prev-btn');
  let nextBtn = document.getElementById('next-btn');

  let products = []

  try {
    let response = await fetch('https://dummyjson.com/products')
    let data = await response.json()
    products = data.products

    function renderProduct(index) {
      let product = products[index];
      viewer.innerHTML = `
        <img src="${product.images[0]}" alt="${product.title}" />
        <h2>${product.title}</h2>
        <p>${product.description}</p>
        <p><strong>Price:</strong> $${product.price}</p>
        <p><strong>Rating:</strong> ⭐ ${product.rating} / 5</p>
      `;

console.log(currentIndex);

      if (currentIndex===0) {
        prevBtn.disabled = true
      }else{prevBtn.disabled = false}

      if (currentIndex === products.length - 1) {
        nextBtn.disabled === true
      }else{nextBtn.disabled === false}
     }

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        renderProduct(currentIndex)
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < products.length - 1) {
        currentIndex++;
        renderProduct(currentIndex);
      }
    });

    renderProduct(currentIndex);

  } catch (error) {
    console.error(error);
    viewer.innerHTML = '<p>Failed to load products.</p>';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
  }
}

