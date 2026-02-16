export function getList() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("myList") || "[]");
}

export function saveList(list) {
  localStorage.setItem("myList", JSON.stringify(list));
}

export function addToList(movie) {
  const list = getList();
  const exists = list.some((item) => item.id === movie.id);
  if (!exists) {
    list.push(movie);
    saveList(list);
  }
}

export function isInList(id) {
  const list = getList();
  return list.some((item) => item.id === id);
}
