import { FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';

export function XIcon({ size, color }) {
  return <FaXTwitter size={size} color={color} aria-hidden="true" />;
}

export function LinkedInIcon({ size, color }) {
  return <FaLinkedin size={size} color={color} aria-hidden="true" />;
}

export function GitHubIcon({ size, color }) {
  return <SiGithub size={size} color={color} aria-hidden="true" />;
}
