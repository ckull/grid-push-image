// src/utils/positions.js
export const POSITION_CLASSES = {
    NORTH: 'pos-north',
    SOUTH: 'pos-south',
    WEST:  'pos-west',
    EAST:  'pos-east',
  };
  
  export function determinePositionClass(itemRect, clickedRect) {
    if (itemRect.bottom < clickedRect.top) return POSITION_CLASSES.NORTH;
    if (itemRect.top > clickedRect.bottom) return POSITION_CLASSES.SOUTH;
    if (itemRect.right < clickedRect.left) return POSITION_CLASSES.WEST;
    if (itemRect.left > clickedRect.right) return POSITION_CLASSES.EAST;
    return '';
  }