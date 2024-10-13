export let cart = [{
  productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2,
},{
  productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity: 1,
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

export function delCart(productId) {
  let newCart = [];
  
  cart.forEach((item) => {
    if (item.productId !== productId) {
      newCart.push(item);
    }
  });
  cart = newCart;
}
