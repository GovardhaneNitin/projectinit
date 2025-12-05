/**
 * Smooth Scroll Utility
 *
 * Handles smooth scrolling to section anchors with offset for fixed navbar
 */

/**
 * Smoothly scrolls to a target element with an offset for the fixed navbar
 * @param targetId - The ID of the target element (without the # symbol)
 * @param offset - Offset in pixels from the top (default: 80px for navbar)
 */
export const smoothScrollTo = (targetId: string, offset: number = 80): void => {
  const element = document.getElementById(targetId);

  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

/**
 * Sets up smooth scroll listeners for all anchor links on the page
 */
export const initSmoothScroll = (): void => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href")?.substring(1);

      if (targetId) {
        smoothScrollTo(targetId);
      }
    });
  });
};
