export function selectExpenses(items, category) {
  if (category === "Të gjitha") {
    return items;
  }

  return items.filter((item) =>
    item.category === category
  );

}

export function sumExpenses(shown) {
  let total = 0;

  for (const item of shown) {
    total = total + item.amount;
  }

  return total;
}

export function isOver(total, budget) {
  if(total>budget){
    return true;
  }
  return false;
}
