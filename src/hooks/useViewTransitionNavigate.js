// src/hooks/useViewTransitionNavigate.js
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';

/**
 * Custom hook for navigation that integrates the View Transitions API.
 * If the browser supports View Transitions, it will trigger a transition
 * before navigating to the new route.
 *
 * @param {HTMLElement | null} [elementToTransition=null] - An optional DOM element to apply a view-transition-name to.
 * @param {string} [viewTransitionName=''] - The name to assign to the elementToTransition. Must be unique.
 * @returns {Function} A navigate function similar to react-router-dom's useNavigate,
 * but with View Transitions support and optional shared element capability.
 */
export const useViewTransitionNavigate = (elementToTransition = null, viewTransitionName = '') => {
  const navigate = useNavigate();

  const viewTransitionNavigate = useCallback((to, options) => {
    // Check if the View Transitions API is supported by the browser
    if (document.startViewTransition) {
      // If an element and a name are provided, apply the view-transition-name
      if (elementToTransition && viewTransitionName) {
        elementToTransition.style.viewTransitionName = viewTransitionName;
      }

      // Start a view transition
      document.startViewTransition(() => {
        // Perform the actual navigation inside the callback.
        navigate(to, options);
      }).finished.then(() => {
        // After the transition finishes, remove the view-transition-name to clean up
        if (elementToTransition && viewTransitionName) {
          elementToTransition.style.viewTransitionName = '';
        }
      });
    } else {
      // If not supported, just perform regular navigation
      navigate(to, options);
    }
  }, [navigate, elementToTransition, viewTransitionName]); // Dependency array: recreate function if dependencies change

  return viewTransitionNavigate;
};
