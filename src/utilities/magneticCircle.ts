import { gsap } from "gsap";

class Cursor {
  el: HTMLElement;

  constructor(el: HTMLElement) {
    this.el = el;
    this.bind();
  }

  bind() {
    document.addEventListener("mousemove", this.move.bind(this), false);
  }

  move(e: MouseEvent) {
    const cursorPosition = {
      left: e.clientX,
      top: e.clientY,
    };

    const trigger = (e.target as HTMLElement).closest("[data-magnetic-circle]");
    const attr = trigger?.getAttribute("data-magnetic-circle");
    const isMagnetic = attr?.includes("magnetic") ?? false;
    const isMagneticCircle = attr?.includes("magnetic-circle") ?? false;

    if (trigger && isMagnetic) {
      const { width, height, left, top } = trigger.getBoundingClientRect();
      const dimension = Math.max(width, height);

      const targetPosition = {
        left: left + width / 2,
        top: top + height / 2,
      };

      const distance = {
        x: targetPosition.left - cursorPosition.left,
        y: targetPosition.top - cursorPosition.top,
      };

      const angle = Math.atan2(distance.x, distance.y);
      const hypotenuse = Math.sqrt(
        distance.x * distance.x + distance.y * distance.y
      );

      if (isMagneticCircle) {
        gsap.to(this.el, {
          duration: 0.4,
          left: targetPosition.left - (Math.sin(angle) * hypotenuse) / 2,
          top: targetPosition.top - (Math.cos(angle) * hypotenuse) / 2,
          opacity: 1,
        });
      } else {
        gsap.to(this.el, {
          duration: 0.4,
          left: cursorPosition.left,
          top: cursorPosition.top,
          opacity: trigger ? 1 : 0,
        });
      }

      gsap.to(trigger, {
        duration: 0.4,
        x: -((Math.sin(angle) * hypotenuse) / 2),
        y: -((Math.cos(angle) * hypotenuse) / 2),
      });
    } else {
      gsap.to(this.el, {
        duration: 0.4,
        left: cursorPosition.left,
        top: cursorPosition.top,
        opacity: trigger ? 1 : 0,
      });

      const magneticElements = document.querySelectorAll(
        `[data-magnetic-circle]`
      );

      if (magneticElements.length > 0) {
        gsap.to(magneticElements, {
          duration: 0.4,
          x: 0,
          y: 0,
        });
      }
    }
  }
}

export { Cursor };
