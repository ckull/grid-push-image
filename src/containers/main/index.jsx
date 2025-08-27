import { Container } from "./styled";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
import Flip from "gsap/src/Flip";
import { determinePositionClass } from "../../utils/position";

const MainContainer = () => {
  const animationDefaults = { duration: 1.8, ease: "expo.inOut" };
  const imageIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  const gridRef = useRef(null);
  const fullScreenRef = useRef(null);
  const flipState = useRef(null);
  const animatingIndex = useRef(null); // Track which index is animating

  const [isFullScreen, setIsFullScreen] = useState(false);
  const [fullScreenIndex, setFullScreenIndex] = useState(null);
 
  useEffect(() => {
    gsap.registerPlugin(Flip);
  }, []);

  const handleClick = (e) => {
    const idx = Number(e.currentTarget.dataset.index);
    const currentImg = e.currentTarget;
    
    console.log('Clicking image at index:', idx);
    console.log('Current element:', currentImg);
    console.log('Is currently fullscreen:', isFullScreen);
    
    // Store the index we're animating BEFORE state change
    animatingIndex.current = idx;
    
    // Capture state BEFORE React state change
    flipState.current = Flip.getState(currentImg, {props: 'borderRadius'});
    
    // Handle other items animation - only when opening fullscreen
    if (!isFullScreen) {
      const gridItem = gridRef.current.querySelectorAll('.grid__item')[idx];
      const allItems = Array.from(gridRef.current.querySelectorAll('.grid__item'));
      pushOtherItems(gridItem, allItems, true); // true = opening
    } else if (fullScreenIndex === idx) {
      // When closing, reset other items
      const allItems = Array.from(gridRef.current.querySelectorAll('.grid__item'));
      resetOtherItems(allItems);
    }
    
    // Update React state - this will move the element between containers
    if (isFullScreen && fullScreenIndex === idx) {
      // Close fullscreen
      setIsFullScreen(false);
      setFullScreenIndex(null);
    } else {
      // Open fullscreen
      setIsFullScreen(true);
      setFullScreenIndex(idx);
    }
  };

  useGSAP(
    () => {
      if (!flipState.current || animatingIndex.current === null) return;
      
      console.log('Running Flip animation');
      console.log('Flip state:', flipState.current);
      console.log('isFullScreen:', isFullScreen);
      console.log('fullScreenIndex:', fullScreenIndex);
      console.log('animatingIndex:', animatingIndex.current);
      
      // Find the target element after React re-render
      let targetElement;
      if (isFullScreen) {
        // Moving to fullscreen
        targetElement = fullScreenRef.current?.querySelector(`[data-index="${animatingIndex.current}"]`);
      } else {
        // Moving back to grid
        targetElement = gridRef.current?.querySelector(`[data-index="${animatingIndex.current}"]`);
      }
        
      console.log('Target element:', targetElement);
      
      if (targetElement) {
        Flip.from(flipState.current, {
          ...animationDefaults,
          scale: true,
          absolute: true,
          props: "borderRadius",
          targets: [targetElement],
        });
      }
      
      // Clear flip state and animating index after animation starts
      flipState.current = null;
      animatingIndex.current = null;
    },
    { dependencies: [isFullScreen, fullScreenIndex] }
  );

  const pushOtherItems = (gridItem, allItems, isOpening) => {
    const otherItems = allItems.filter((el) => el !== gridItem);
    const clickedRect = gridItem.getBoundingClientRect();
    const state = Flip.getState(otherItems);

    otherItems.forEach((item) => {
      const cls = determinePositionClass(item.getBoundingClientRect(), clickedRect);
      if (cls) {
        item.classList.toggle(cls, isOpening);
        gsap.set(item, {
          rotation: isOpening ? gsap.utils.random(-60, 60) : 0
        });
      }
    });

    Flip.from(state, {
      ...animationDefaults,
      scale: true,
      prune: true,
    });
  };

  const resetOtherItems = (allItems) => {
    const state = Flip.getState(allItems);
    
    allItems.forEach((item) => {
      // Remove all position classes
      item.classList.remove('pos-north', 'pos-south', 'pos-west', 'pos-east'); // adjust class names as needed
      gsap.set(item, {
        rotation: 0
      });
    });

    Flip.from(state, {
      ...animationDefaults,
      scale: true,
      prune: true,
    });
  };

  return (
    <Container>
      <div ref={gridRef} className="grid grid--rounded">
        {imageIds.map((id, i) => (
          <div key={id} className={`grid__item pos-${i+1}`}>
            {/* Only render in grid when NOT in fullscreen mode */}
            {!(isFullScreen && fullScreenIndex === i) && (
              <div
                className="grid__img"
                data-index={i}
                data-flip-id={`img-${i}`}
                onClick={handleClick}
                style={{ backgroundImage: `url(/images/${id}.jpg)` }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="fullscreen fullscreen--rounded" ref={fullScreenRef}>
        {/* Only render in fullscreen when in fullscreen mode */}
        {isFullScreen && fullScreenIndex !== null && (
          <div
            className="grid__img grid__img--fullscreen"
            data-index={fullScreenIndex}
            data-flip-id={`img-${fullScreenIndex}`}
            onClick={handleClick}
            style={{
              backgroundImage: `url(/images/${imageIds[fullScreenIndex]}.jpg)`,
            }}
          />
        )}
      </div>
    </Container>
  );
};

export default MainContainer