import { useEffect, useRef } from 'react'

export function useCustomCursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX + 'px'
      cursor.style.top = mouseY + 'px'
    }

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.1
      followerY += (mouseY - followerY) * 0.1
      follower.style.left = followerX + 'px'
      follower.style.top = followerY + 'px'
      requestAnimationFrame(animateFollower)
    }

    const onMouseOver = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        cursor.style.width = '24px'
        cursor.style.height = '24px'
        follower.style.width = '60px'
        follower.style.height = '60px'
        follower.style.borderColor = 'rgba(212,175,55,0.8)'
      }
    }

    const onMouseOut = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      follower.style.width = '36px'
      follower.style.height = '36px'
      follower.style.borderColor = 'rgba(212,175,55,0.4)'
    }

    document.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    animateFollower()

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return { cursorRef, followerRef }
}
