import {element, elementProps} from './element';

let colorGrid = null;

export function updateColorGrid(grid) {
  colorGrid = grid;
  colorGrid.readyReadGrid();
  const gridHeight = colorGrid.height;
  const gridWidth = colorGrid.width;

  // update the grid to the next frame
  let leftFirst = true;
  for (let y = 0; y < gridHeight; y++) {
    for (let i = 0; i < gridWidth; i++) {
      const x = leftFirst ? i : gridWidth - 1 - i;
      handlePixel(x, y);
    }
    leftFirst = !leftFirst;
  }

}

export function paintFromMouse(mouse, grid) {
  colorGrid = grid;
  handleMouse(mouse);
}

function handlePixel(x, y) {
  const dir = Math.random() < 0.5 ? 1 : -1;
  const pixelId = colorGrid.getReadGridPixelId(x, y);
  switch (pixelId) {
    case element.sandId:
    case element.dirtId:
    case element.seedId:
    case element.ashId:
    case element.ablazeCharcoalId:
      handleSolid(x, y, dir, pixelId);
      break;
    case element.waterId:
    case element.oilId:
      handleLiquid(x, y, dir, pixelId);
      break;
    case element.fireId:
      handleFire(x, y, dir);
      break;
    case element.growingFlowerId:
      handleGrowingFlower(x, y, dir, pixelId);
      break;
    case element.flowerStemId:
    case element.redPetalId:
    case element.yellowPetalId:
    case element.bluePetalId:
    case element.pinkPetalId:
    case element.purplePetalId:
      handlePlantMatter(x, y, pixelId);
      break;
    case element.ablazePlantId:
      handleAblazeElements(x, y, pixelId);
      break;
    case element.emptyId:
    default:
  }
}

function handleAblazeElements(x, y, pixelId) {

  if (hasAdjacentPixel(x, y, element.waterId)) {
    colorGrid.setPixel(x, y, element.ashId);
  }

  if (pixelId === element.ablazePlantId) {
    const shouldTransform = Math.random() < elementProps[pixelId].charcoalChance;
    if (shouldTransform) {
      colorGrid.setPixel(x, y, element.ablazeCharcoalId);
    }
  } else if (pixelId === element.ablazeCharcoalId) {
    const shouldTransform = Math.random() < elementProps[pixelId].ashChance;
    if (shouldTransform) {
      colorGrid.setPixel(x, y, element.ashId);
    }
  }
  produceFire(x, y);
}

function handlePlantMatter(x, y, pixelId) {
  if (shouldPlantCatchFire(x, y, pixelId)) {
    colorGrid.setPixel(x, y, element.ablazePlantId);
  }
}

function shouldPlantCatchFire(x, y, pixelId) {
  if (shouldCatchFire(x, y, pixelId)) {
    return true;
  }
  if (hasAdjacentPixel(x, y, element.ablazePlantId) && Math.random() < elementProps[element.ablazePlantId].spreadChance) {
    return true;
  }
}

function handleGrowingFlower(x, y, dir, pixelId) {
  if (Math.random() < elementProps[pixelId].stopGrowingChance) {
    return;
  }

  if (Math.random() < elementProps[pixelId].bloomChance) {
    bloomFLower(x, y, pixelId);
    return;
  }

  const top = colorGrid.isEmpty(x, y - 1);
  const topLeft = colorGrid.isEmpty(x - 1, y - 1);
  const topRight = colorGrid.isEmpty(x + 1, y - 1);

  const shouldGrowUp = Math.random() < elementProps[pixelId].topBias;
  
  if (shouldGrowUp && top) {
    colorGrid.setPixel(x, y - 1, element.growingFlowerId);
    colorGrid.setPixel(x, y, element.flowerStemId);
  } else if (topLeft || topRight) {
    if (topLeft && topRight) {
      colorGrid.setPixel(x + dir, y - 1, element.growingFlowerId);
      colorGrid.setPixel(x, y, element.flowerStemId);
    } else if (topLeft) {
      colorGrid.setPixel(x - 1, y - 1, element.growingFlowerId);
      colorGrid.setPixel(x, y, element.flowerStemId);
    } else if (topRight) {
      colorGrid.setPixel(x + 1, y - 1, element.growingFlowerId);
      colorGrid.setPixel(x, y, element.flowerStemId);
    }
  }
}

function bloomFLower(x, y, pixelId) {
  colorGrid.setPixel(x, y, element.flowerStemId);
  const flowerPetalId = pickRandomFlowerPetalId();
  const shouldGrowOverStem = Math.random() < elementProps[pixelId].growOverStemChance;
  for (let i = -3; i <= 3; i++) {
    for (let j = -1; j >= -4; j--) {
      if (Math.random() < elementProps[pixelId].hollowChance) {
        continue;
      }

      if (!shouldGrowOverStem) {
        if (colorGrid.isPixel(x + i, y + j, element.flowerStemId)) {
          continue;
        }
      }

      if (colorGrid.isEmpty(x + i, y + j) || colorGrid.isPixel(x + i, y + j, element.flowerStemId)) {
        if (
          (j !== -4 || i !== -3) && 
          (j !== -4 || i !== 3) &&
          (j !== -1 || i !== -3) &&
          (j !== -1 || i !== 3)
        ) {
          colorGrid.setPixel(x + i, y + j, flowerPetalId);
        }
      }
    }
  }
}

function pickRandomFlowerPetalId() {
  return 10 + Math.floor((Math.random() * 5));
}

function handleFire(x, y, dir) {
  let rise = true;
  if (fireShouldDissapear()) {
    colorGrid.setPixel(x, y, element.emptyId);
    return;
  } else if (fireShouldSlow()) {
    return;
  } else if (!fireShouldRise()) {
    rise = false;
  }

  const top = shouldSwapFire(x, y - 1);
  const topLeft = shouldSwapFire(x - 1, y - 1);
  const topRight = shouldSwapFire(x +  1, y - 1);
  const left = shouldSwapFire(x - 1, y);
  const right = shouldSwapFire(x + 1, y);
  if (top && rise) {
    colorGrid.swapPixel(x, y, x, y - 1);
  } else if ((topLeft && rise) || (topRight && rise)) {
    if (topLeft && topRight) {
      colorGrid.swapPixel(x, y, x + dir, y - 1);
    } else if (topLeft) {
      colorGrid.swapPixel(x, y, x - 1, y - 1);
    } else if (topRight) {
      colorGrid.swapPixel(x, y, x + 1, y - 1);
    }
  } else {
    if (left && right) {
      colorGrid.swapPixel(x, y, x + dir, y);
    } else if (left) {
      colorGrid.swapPixel(x, y, x - 1, y);
    } else if (right) {
      colorGrid.swapPixel(x, y, x + 1, y);
    }
  }
}

function handleSolid(x, y, dir, pixelId) {
  if (shouldCatchFire(x, y, pixelId)) {
    colorGrid.setPixel(x, y, element.fireId);
    return;
  }

  if (shouldStartGrowing(x, y, pixelId)) {
    colorGrid.setPixel(x, y, element.growingFlowerId);
    return;
  }

  if (shouldDissapear(x, y, pixelId)) {
    colorGrid.setPixel(x, y, element.emptyId);
    return;
  }

  if (pixelId === element.ablazeCharcoalId) {
    handleAblazeElements(x, y, pixelId);
  }

  const bottom = shouldSwap(pixelId, x, y + 1)
  const botLeft = shouldSwap(pixelId, x - 1, y + 1);
  const botRight = shouldSwap(pixelId, x + 1, y + 1);
  if (bottom) {
    colorGrid.swapPixel(x, y, x, y + 1);
  } else {
    if (botLeft && botRight ) {
      colorGrid.swapPixel(x, y, x + dir, y + 1);
    } else if (botLeft) {
      colorGrid.swapPixel(x, y, x - 1 , y + 1);
    } else if (botRight) {
      colorGrid.swapPixel(x, y, x + 1, y + 1);
    }
  }
}

function shouldDissapear(x, y, pixelId) {
  if (pixelId === element.seedId) {
    return (hasAdjacentPixel(x, y, element.growingFlowerId) || hasAdjacentPixel(x, y, element.flowerStemId));
  }
}

function handleLiquid(x, y, dir, pixelId) {
  if (shouldCatchFire(x, y, pixelId)) {
    colorGrid.setPixel(x, y, element.fireId);
    produceFire(x, y);
    return;
  }

  const bottom = shouldSwap(pixelId, x, y + 1)
  const botLeft = shouldSwap(pixelId, x - 1, y + 1);
  const botRight = shouldSwap(pixelId, x + 1, y + 1);
  const left = shouldSwap(pixelId, x - 1, y);
  const right = shouldSwap(pixelId, x + 1, y);
  if (bottom) {
    colorGrid.swapPixel(x, y, x, y + 1);
  } else if (botLeft || botRight) {
    if (botLeft && botRight ) {
      colorGrid.swapPixel(x, y, x + dir, y + 1);
    } else if (botLeft) {
      colorGrid.swapPixel(x, y, x - 1, y + 1);
    } else if (botRight) {
      colorGrid.swapPixel(x, y, x + 1, y + 1);
    }
  } else {
    if (left && right) {
      colorGrid.swapPixel(x, y, x + dir, y);
    } else if (left) {
      colorGrid.swapPixel(x, y, x - 1, y);
    } else if (right) {
      colorGrid.swapPixel(x, y, x + 1, y);
    }
  }
}

// Seed Interaction
function shouldStartGrowing(x, y) {
  if (
    (colorGrid.isPixel(x, y, element.seedId) && 
    colorGrid.isPixel(x, y + 1, element.dirtId)) ||
    colorGrid.isPixel(x, y + 1, element.growingFlowerId)
  ) {
    return true;
  }
  return false;
}

// Fire Interaction
function produceFire(x, y) {
  // setFireIfNotEmpty(x, y - 1);
  setFireIfNotEmpty(x, y + 1);
  setFireIfNotEmpty(x - 1, y);
  setFireIfNotEmpty(x + 1, y);
}

function setFireIfNotEmpty(x, y) {
  if (colorGrid.isEmpty(x, y)) {
    colorGrid.setPixel(x, y, element.fireId);
  }
}

function shouldCatchFire(x, y, pixelId) {
  let shouldCatch = Math.random() < elementProps[pixelId].flammability;
  if (shouldCatch) {
    return hasAdjacentPixel(x, y, element.fireId);
  }
  return false;
}

// Fire movement
function shouldSwapFire(x, y) {
  return colorGrid.isEmpty(x, y);
}

function fireShouldRise() {
  return Math.random() < elementProps[element.fireId].riseRate;
}

function fireShouldDissapear() {
  return Math.random() < elementProps[element.fireId].burnRate;
}

function fireShouldSlow() {
  return Math.random() < elementProps[element.fireId].slowRate;
}

function hasAdjacentPixel(x, y, pixelId) {
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i !== 0 || j !== 0) {
        if (colorGrid.isInBounds(x + i, y + j) && colorGrid.getPixel(x + i, y + j) === pixelId) {
          return true;
        }
      }
    }
  }
  return false;
}

function shouldSwap(pixelId, x, y) {
  if (colorGrid.isEmpty(x, y)) {
    return true;
  } else if (colorGrid.isInBounds(x, y)) {
    const locationPixelId = colorGrid.getReadGridPixelId(x, y);
    const density =  elementProps[pixelId].density;
    const locationDensity =  elementProps[locationPixelId].density;

    return density > locationDensity;
  }
  return false;
}

function handleMouse(mouse) {
  if (mouse.down) {
    const offSet = Math.floor(mouse.size / 2);
    colorGrid.setSquare(mouse.x - offSet, mouse.y - offSet, mouse.size, mouse.element);
  }
} 