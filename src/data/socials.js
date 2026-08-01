import { Mail } from 'lucide-react'
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from '../components/icons/BrandIcons'
import { profile } from './portfolio'

/** The four contact channels shown in the hero, contact block and footer. */
export const socials = [
  { id: 'github', label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { id: 'leetcode', label: 'LeetCode', href: profile.leetcode, Icon: LeetCodeIcon },
  { id: 'email', label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]
