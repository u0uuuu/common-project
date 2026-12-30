export function MenuInit() {
  const el = document.documentElement;
    el.style.setProperty("--contexify-menu-minWidth", "130px");
    el.style.setProperty("--contexify-item-color", "black");
    el.style.setProperty("--contexify-activeItem-bgColor", "#000080");  //rgba(0,0,0,0.07)
    el.style.setProperty("--contexify-activeItem-color", "white");
    el.style.setProperty("--contexify-arrow-color", "black");
    el.style.setProperty("--contexify-activeArrow-color", "white");
    el.style.setProperty(
      "--contexify-menu-shadow",
      "0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)"
    );
    el.style.setProperty("--contexify-menu-padding", "2px");
    el.style.setProperty("--contexify-separator-margin", "0px");
    el.style.setProperty("--contexify-menu-radius", "1px");
    el.style.setProperty("--contexify-itemContent-padding", "2px");

    el.style.setProperty("--contexify-menu-bgColor", "rgb(195, 199, 203)");
    el.style.setProperty("--contexify-activeItem-radius", "1px");
}