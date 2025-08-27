// src/hooks/useGridFlip.js
import Flip from 'gsap/Flip';
import { useAtom } from 'jotai';
import { useEffect } from 'react';
import { fullScreenAtom } from '../atoms/grid';
import { determinePositionClass } from '../utils/position';
import gsap from 'gsap';
export function useGridFlip(animationDefaults) {
  const [fullScreenIndex, setFullScreenIndex] = useAtom(fullScreenAtom);

  const toggleImage = (gridItem, gridImage, allItems) => {
    const state = Flip.getState(allItems);
    gsap.set(gridItem, { zIndex: 100 });
    if (fullScreenIndex === null) {
      // expand
      setFullScreenIndex(Number(gridImage.dataset.index));
    } else {
      // collapse
      setFullScreenIndex(null);
    }

    Flip.from(state, {
      ...animationDefaults,
      scale: true,
      prune: true,
    });
  };

  const pushOtherItems = (gridItem, allItems) => {
    const otherItems = allItems.filter((el) => el !== gridItem);
    const clickedRect = gridItem.getBoundingClientRect();
    const state = Flip.getState(otherItems);

    otherItems.forEach((item) => {
      const cls = determinePositionClass(item.getBoundingClientRect(), clickedRect);
      if (cls) item.classList.toggle(cls, fullScreenIndex === null);
    });

    Flip.from(state, {
      ...animationDefaults,
      scale: true,
      prune: true,
    });
  };

  return { toggleImage, pushOtherItems, fullScreenIndex };
}
