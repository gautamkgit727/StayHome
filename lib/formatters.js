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

function getQueryParam(params, key, fallback = "") {
  const value = params?.[key];

  if (Array.isArray(value)) {
    return String(value[0] || fallback);
  }

  if (value === undefined || value === null) {
    return fallback;
  }

  return String(value);
}

function parsePageParam(value, fallback = 1) {
  const pageNumber = Number.parseInt(String(value || fallback), 10);
  return Number.isFinite(pageNumber) && pageNumber > 0 ? pageNumber : fallback;
}

function normalizeSearchValue(value) {
  return String(value || "").trim().toLowerCase();
}

function itemMatchesSearch(query, values) {
  const needle = normalizeSearchValue(query);

  if (!needle) {
    return true;
  }

  return values.some((value) => normalizeSearchValue(value).includes(needle));
}

function comparePrimitiveValues(leftValue, rightValue) {
  if (leftValue === rightValue) {
    return 0;
  }

  if (leftValue === null || leftValue === undefined || leftValue === "") {
    return 1;
  }

  if (rightValue === null || rightValue === undefined || rightValue === "") {
    return -1;
  }

  if (typeof leftValue === "number" && typeof rightValue === "number") {
    return leftValue - rightValue;
  }

  const leftTimestamp = new Date(leftValue).getTime();
  const rightTimestamp = new Date(rightValue).getTime();

  if (!Number.isNaN(leftTimestamp) && !Number.isNaN(rightTimestamp)) {
    return leftTimestamp - rightTimestamp;
  }

  return String(leftValue).localeCompare(String(rightValue), undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function sortItems(items, accessor, direction = "asc") {
  return [...items].sort((leftItem, rightItem) => {
    const comparison = comparePrimitiveValues(accessor(leftItem), accessor(rightItem));
    return direction === "desc" ? comparison * -1 : comparison;
  });
}

function paginateItems(items, page = 1, pageSize = 8) {
  const totalItems = items.length;
  const totalPages = Math.max(Math.ceil(totalItems / pageSize), 1);
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pagedItems = items.slice(startIndex, startIndex + pageSize);
  const startItem = totalItems ? startIndex + 1 : 0;
  const endItem = totalItems ? startIndex + pagedItems.length : 0;

  return {
    items: pagedItems,
    currentPage,
    totalItems,
    totalPages,
    pageSize,
    startItem,
    endItem,
  };
}

function createQueryString(currentParams = {}, overrides = {}) {
  const nextParams = new URLSearchParams();
  const mergedParams = {
    ...currentParams,
    ...overrides,
  };

  Object.entries(mergedParams).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "" || value === false) {
      return;
    }

    if (key === "page" && Number(value) <= 1) {
      return;
    }

    nextParams.set(key, String(value));
  });

  const queryString = nextParams.toString();
  return queryString ? `?${queryString}` : "";
}

export {
  createQueryString,
  formatCurrency,
  formatDate,
  formatListingPrice,
  getQueryParam,
  itemMatchesSearch,
  paginateItems,
  parsePageParam,
  sortItems,
};
