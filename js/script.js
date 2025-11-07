//Funcionalidad del carrito
let cart = [];
let selecteColor = ' ';

//Elementos DOM
const cartToggle = document.getElementById('cartToggle');
const cartCount= document.getElementById('cartCount');
const cartSidebar= document.getElementById('cartSidebar');
const closeCart= document.getElementById('closeCart');
const cartItems= document.getElementById('cartItems');
const emptyCartMessage= document.getElementById('emptyCartMessage');
const cartTotal= document.getElementById('cartTotal');
const checkoutBtn= document.getElementById('checkoutBtn');
const overlay= document.getElementById('overlay');

//Inicializar el sitio web cuando se carga el DOM
document.addEventListener('DOMContentLoaded', init);

//Inicializar el sitio
function init(){
    loadCart();
    setupEventListeners();
    updateCartUI();
}
//Cargar el carrito de compras
function loadCart(){
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart){
        cart = JSON.parse(savedCart);
    }
}
//Configurar oyentes de los eventos
function setupEventListeners(){
    // Alterar carrito
    cartToggle.addEventListener('click',toggleCart);
    //cerrar carrito
    closeCart.addEventListener('click',toggleCart);
    //superposicion hacer click para cerrar el carrito
    overlay.addEventListener('click',toggleCart);
    //botones agregar el carrito
    document.querySelectorAll('.add-to-cart').forEach(button =>{
        button.addEventListener('click',addToCartHandler);
    });

    //Seleccion de color 
    document.querySelectorAll('.color-option').forEach(button =>{
        button.addEventListener('click',selecteColor);
    });

    //boton de pago
    checkoutBtn.addEventListener('click', checkout);       
}
    // Activar o desactivar la visivilidad del carrito
    function toggleCart(){
        cartSidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.classList.toggleç('no-scroll');
    }
    //Agregar al carrito de compras
    function addToCartHandler(){
    const buttton = e.target;
    const id = button.getAttribute('data-id');
    const name = button.getAttribute('data-name');
    const price = parseFloat(button.getAttribute('data-price'));
    //obtener el color seleccionado o usar la primera opciòn como predeterminado
    const colorOptions = button.parentElement.querySelectorAll('.color-option');
    let color = selectedColor;
    //color por defecto
    if(!color && colorOptions.length > 0){
        color = colorOptions[0].getAttribute('data-color');
        colorOptions[0].classList.add('active');
    }
    //
    addToCart(id, name, price, color);
    //
    showNotification('${name} fue agregado al carrito');
}











