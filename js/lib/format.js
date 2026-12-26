export const money = (amount) => `KSh ${amount.toLocaleString("en-KE")}`;

export const priceLabel = ({ price, from }) => (price == null ? "Price on request" : `${from ? "From " : ""}${money(price)}`);
