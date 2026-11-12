(function (root) {
  "use strict";

  const storageKey = "math-foundations-parent-access";

  function dateKey(date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  }

  function expectedPassword(date) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = String(date.getFullYear()).slice(-2);
    return String(Number(`${day}${month}${year}`) * 20);
  }

  function unlock(storage, password, date = new Date()) {
    if (String(password).trim() !== expectedPassword(date)) return false;
    storage.setItem(storageKey, dateKey(date));
    return true;
  }

  function isUnlocked(storage, date = new Date()) {
    const unlocked = storage.getItem(storageKey) === dateKey(date);
    if (!unlocked) storage.removeItem(storageKey);
    return unlocked;
  }

  function lock(storage) {
    storage.removeItem(storageKey);
  }

  const access = { dateKey, unlock, isUnlocked, lock, storageKey };
  if (typeof module !== "undefined" && module.exports) module.exports = access;
  root.MathParentAccess = access;
})(typeof window !== "undefined" ? window : globalThis);
