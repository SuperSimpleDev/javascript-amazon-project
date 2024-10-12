export const cart = [{
  productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2,
}]

export function cartUpdate(productId) {
    let quant = 0;
        cart.forEach((item) => {
            quant += item.quantity;
            document.querySelector('.cart-quantity').innerHTML = quant;
            document.querySelector(`.added-to-cart-${productId}`).innerHTML = '<img class="added" src="images/icons/checkmark.png"> Added';
  
        });
        setTimeout(() => {
          document.querySelector(`.added-to-cart-${productId}`).innerHTML = '';
        },2000)
  }