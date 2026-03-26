function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatListingPrice(property) {
  const amount = formatCurrency(property.price);
  return property.purpose === "rent" ? `${amount}/mo` : amount;
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateValue));
}

export { formatCurrency, formatDate, formatListingPrice };
