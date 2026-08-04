export const products = [
    {
        id: 1,
        name: 'Laptop',
        price: 1500,
        description: 'A high-performance laptop for all your needs.',
    },
    {
        id: 2,
        name: 'Smartphone',
        price: 700,
        description: 'A modern smartphone with an excellent camera.',
    },
    {
        id: 3,
        name: 'Headphones',
        price: 200,
        description: 'Noise-cancelling headphones for better focus.',
    },
];
import Handlebars from "handlebars";
import { products } from "../data.js";
import template from "./templates/product.hbs";

const container = document.querySelector("#products");

const html = products
    .map(product => template(product))
    .join("");

container.innerHTML = html;