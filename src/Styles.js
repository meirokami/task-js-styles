function hasClass(elem, elemClass) {
    return elem.classList.contains(elemClass);
}

function addClass(elem, elemClass) {
    elem.classList.add(elemClass);
}

function removeClass(elem, elemClass) {
    elem.classList.remove(elemClass);
}

function toggleClass(elem, elemClass) {
    elem.classList.toggle(elemClass);
}

module.exports = {
    hasClass,
    addClass,
    removeClass,
    toggleClass,
};
