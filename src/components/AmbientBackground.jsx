import { PixelAnimation } from './ui/PixelAnimation';

/**
 * AmbientBackground - Forwarding wrapper to PixelAnimation for backwards compatibility.
 */
export default function AmbientBackground(props) {
    return <PixelAnimation {...props} />;
}
