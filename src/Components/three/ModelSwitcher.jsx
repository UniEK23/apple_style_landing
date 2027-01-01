// Handles and renders the transitions between different product models. Enables presentation controls to allow uses rotate and view the models.

import { useRef } from "react"

// 14 and 16 --> PresentationControls
const ModelSwitcher = ({ scale, isMobile }) => {
    const smallMacbookRef = useRef();
    const largeMacbookRef = useRef();

    const showLargeMacbook = scale === 0.08 || scale == 0.05;

  return (
    <div>ModelSwitcher</div>
  )
}

export default ModelSwitcher