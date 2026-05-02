import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Component that resets scroll position to top on every route change.
 */
export default function ScrollToTopNavigation() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}
