const visions_button = document.getElementById('visions-button');
const manifestor_30_button = document.getElementById('manifestor-30-button');
const manifestor_365_button = document.getElementById('manifestor-365-button');

visions_button.addEventListener('click',()=>{final_product = product_builder('visions')});
manifestor_30_button.addEventListener('click',()=>{final_product=product_builder('manifestor-30')});
manifestor_365_button.addEventListener('click',()=>{final_product=product_builder('manifestor-365')});



const close_payment = document.getElementById('close-payment-dialog-btn');
close_payment.addEventListener('click',()=>payment.close());