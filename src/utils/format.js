const euroToCfa = 655.957;
const cfaFormatter = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 });
export const money = { format: (valueInEuros) => cfaFormatter.format(valueInEuros * euroToCfa) };
export const categoryLabel = (value) => ({ electronics: 'Électronique', jewelery: 'Bijoux', "men's clothing": 'Mode homme', "women's clothing": 'Mode femme' }[value] || value.charAt(0).toUpperCase() + value.slice(1));
