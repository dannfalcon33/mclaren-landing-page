/**
 * Client-side deterrence guard against casual extraction of images and video
 * (blocks context menu on media containers, media drag-to-save, and Ctrl/Cmd+S/U).
 */
const MEDIA_CONTAINER_SELECTOR =
  'img, video, .hero-stage, .design-stage, .tech-stage, .dealership-stage, .finale-stage, .gallery-carousel__stage, .gallery-modal__figure, .gallery-modal__thumb';

export function installMediaProtection(): () => void {
  const handleContextMenu = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest(MEDIA_CONTAINER_SELECTOR)) {
      event.preventDefault();
    }
  };

  const handleDragStart = (event: DragEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest('img, video')) {
      event.preventDefault();
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!event.ctrlKey && !event.metaKey) return;
    const key = event.key.toLowerCase();
    if (key === 's' || key === 'u') {
      event.preventDefault();
    }
  };

  document.addEventListener('contextmenu', handleContextMenu);
  document.addEventListener('dragstart', handleDragStart);
  document.addEventListener('keydown', handleKeyDown);

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu);
    document.removeEventListener('dragstart', handleDragStart);
    document.removeEventListener('keydown', handleKeyDown);
  };
}
