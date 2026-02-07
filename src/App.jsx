import { useEffect, useMemo, useRef, useState } from 'react'

const COLORS = {
  background: 'linear-gradient(160deg, #2C1810, #3E2118, #1E1210)',
  parchment: 'linear-gradient(145deg, #F5E6CC, #E8D5B0, #D4C49A)',
  gold: '#C4A35A',
  darkGold: '#8B6914',
  textDark: '#2C1810',
  textLight: '#F5E6CC',
  accent: '#C4A35A',
  error: '#D4766E',
}

const CONFETTI_COLORS = ['#C4A35A', '#8B6914', '#F5E6CC', '#E8D5B0', '#D4C49A', '#D4766E']

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  )

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 640)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return isMobile
}

function HoverButton({ children, baseStyle, hoverStyle, onClick, onMouseEnter, onMouseLeave, ...rest }) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      {...rest}
      onClick={onClick}
      onMouseEnter={(event) => {
        setHovered(true)
        if (onMouseEnter) onMouseEnter(event)
      }}
      onMouseLeave={(event) => {
        setHovered(false)
        if (onMouseLeave) onMouseLeave(event)
      }}
      style={{
        ...baseStyle,
        ...(hovered ? hoverStyle : null),
      }}
    >
      {children}
    </button>
  )
}

function BookCoverScreen({ isMobile, onOpen }) {
  const buttonBase = {
    padding: isMobile ? '12px 22px' : '14px 30px',
    fontSize: isMobile ? '14px' : '16px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: COLORS.textDark,
    background: 'linear-gradient(145deg, #C4A35A, #8B6914)',
    border: `2px solid ${COLORS.darkGold}`,
    borderRadius: '999px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  }

  const buttonHover = {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
  }

  return (
    <div
      className="flex flex-col items-center"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '24px' : '48px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: isMobile ? '360px' : '520px',
          background: COLORS.parchment,
          color: COLORS.textDark,
          padding: isMobile ? '28px 24px' : '48px 54px',
          border: `2px solid ${COLORS.gold}`,
          boxShadow: 'inset 0 0 18px rgba(44, 24, 16, 0.2), 8px 8px 0 #1a0e08',
          borderRadius: '12px',
          animation: 'coverIn 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: isMobile ? '12px' : '13px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontWeight: 600,
            marginBottom: isMobile ? '12px' : '16px',
          }}
        >
          The Empyrean Series Presents
        </div>
        <div
          style={{
            fontFamily: 'Playfair Display, serif',
            fontWeight: 900,
            fontSize: isMobile ? '38px' : '58px',
            marginBottom: '6px',
          }}
        >
          Fifth Wing
        </div>
        <div
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: isMobile ? '18px' : '22px',
            letterSpacing: '0.08em',
            marginBottom: isMobile ? '14px' : '18px',
          }}
        >
          A Valentine's Tale
        </div>
        <div
          style={{
            fontStyle: 'italic',
            fontSize: isMobile ? '14px' : '16px',
            marginBottom: isMobile ? '18px' : '22px',
          }}
        >
          One question. No dragons were harmed. Probably.
        </div>
        <div
          style={{
            height: '2px',
            background: COLORS.gold,
            margin: isMobile ? '0 auto 16px' : '0 auto 20px',
            width: '60%',
          }}
        />
        <div
          style={{
            fontSize: isMobile ? '13px' : '14px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: isMobile ? '22px' : '28px',
          }}
        >
          by Definitely-Not-Your-Husband
        </div>
        <HoverButton baseStyle={buttonBase} hoverStyle={buttonHover} onClick={onOpen}>
          OPEN BOOK
        </HoverButton>

        <div
          style={{
            position: 'absolute',
            inset: '16px',
            pointerEvents: 'none',
          }}
        >
          {[
            { top: 0, left: 0, borderTop: true, borderLeft: true },
            { top: 0, right: 0, borderTop: true, borderRight: true },
            { bottom: 0, left: 0, borderBottom: true, borderLeft: true },
            { bottom: 0, right: 0, borderBottom: true, borderRight: true },
          ].map((corner, index) => (
            <span
              key={index}
              style={{
                position: 'absolute',
                width: isMobile ? '20px' : '24px',
                height: isMobile ? '20px' : '24px',
                borderColor: COLORS.gold,
                borderStyle: 'solid',
                borderWidth: `${corner.borderTop ? '2px' : '0'} ${corner.borderRight ? '2px' : '0'} ${
                  corner.borderBottom ? '2px' : '0'
                } ${corner.borderLeft ? '2px' : '0'}`,
                ...corner,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function BookshelfScreen({ isMobile, onSecret }) {
  const [opened, setOpened] = useState(() => new Set())
  const [activeMessage, setActiveMessage] = useState(null)
  const messageRef = useRef(null)

  const books = useMemo(
    () => [
      {
        id: 1,
        title: 'Xaden: A Case Study in Red Flags',
        color: '#8B4513',
        message:
          'You fell for a fictional guy who hides everything and broods for a living. And then you married me. So clearly you have a type.',
        height: 190,
      },
      {
        id: 2,
        title: 'A Court of Snacks & Binging',
        color: '#6B3A2A',
        message: 'I know you love me because you let me eat off your plate. Sometimes. When you\'re not looking.',
        height: 175,
      },
      {
        id: 3,
        title: 'The Blanket Wars: An Ongoing Conflict',
        color: '#4A5D3A',
        message: 'I\'ve accepted that I will never win this battle. But I will never stop fighting it.',
        height: 185,
      },
      {
        id: 4,
        title: 'How to Pretend You\'re Listening',
        color: '#7A3B5E',
        message: 'In my defense, I AM listening. I just also happen to be thinking about food at the same time.',
        height: 170,
      },
      {
        id: 5,
        title: 'Things Jeszerrae Is Right About',
        color: '#2E4057',
        message: 'I wanted to keep this one short but apparently it needed to be a whole series.',
        height: 200,
      },
      {
        id: 6,
        title: 'Why I Built This Instead of Buying Flowers',
        color: '#8B6914',
        message: 'Because flowers die in a week and this website will haunt the internet forever. You\'re welcome.',
        height: 195,
      },
      {
        id: 'secret',
        title: '??????????',
        color: '#C4A35A',
        secret: true,
        height: 180,
      },
    ],
    [],
  )

  const openedCount = [...opened].filter((id) => id !== 'secret').length
  const secretUnlocked = openedCount === 6

  useEffect(() => {
    if (isMobile && activeMessage && messageRef.current) {
      messageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [activeMessage, isMobile])

  function handleBookClick(book) {
    if (book.secret) {
      if (secretUnlocked) onSecret()
      return
    }

    setOpened((prev) => new Set([...prev, book.id]))
    setActiveMessage({ title: book.title, text: book.message })
  }

  return (
    <div
      style={{
        minHeight: '100dvh',
        padding: isMobile ? '28px 20px 40px' : '48px 80px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: isMobile ? '18px' : '24px',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: isMobile ? '26px' : '38px',
            marginBottom: '6px',
          }}
        >
          The Bookshelf of Truth
        </div>
        <div style={{ fontSize: isMobile ? '14px' : '16px', opacity: 0.8 }}>
          Tap each book to see what\'s inside...
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: '900px',
          background: 'linear-gradient(180deg, #2d1a12, #1a0f0a)',
          padding: isMobile ? '16px 10px 30px' : '24px 18px 36px',
          borderRadius: '14px',
          position: 'relative',
          boxShadow: 'inset 0 0 18px rgba(0,0,0,0.6)',
        }}
      >
        <div
          className="flex"
          style={{
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: isMobile ? '8px' : '14px',
            flexWrap: 'wrap',
          }}
        >
          {books.map((book) => {
            const isOpened = opened.has(book.id)
            const isSecret = book.secret
            const isClickable = !isSecret || secretUnlocked
            const height = isMobile ? Math.round(book.height * 0.7) : book.height

            return (
              <div
                key={book.id}
                role="button"
                tabIndex={0}
                className="tap"
                onClick={() => handleBookClick(book)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') handleBookClick(book)
                }}
                style={{
                  width: isMobile ? '44px' : '70px',
                  height: `${height}px`,
                  background: book.color,
                  color: COLORS.textLight,
                  borderRadius: '8px 8px 4px 4px',
                  border: `2px solid rgba(0,0,0,0.3)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontSize: isMobile ? '11px' : '13px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  padding: isMobile ? '4px' : '6px',
                  cursor: isClickable ? 'pointer' : 'not-allowed',
                  opacity: isSecret && !secretUnlocked ? 0.4 : 1,
                  transform: isOpened ? 'translateY(-10px)' : 'translateY(0)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease',
                  boxShadow: isOpened
                    ? '0 6px 12px rgba(0,0,0,0.35)'
                    : '0 4px 6px rgba(0,0,0,0.2)',
                  animation: isSecret && secretUnlocked ? 'pulse 2.2s ease-in-out infinite' : 'none',
                  touchAction: 'manipulation',
                  WebkitTapHighlightColor: 'transparent',
                  position: 'relative',
                }}
              >
                <span style={{ transform: 'rotate(180deg)' }}>{book.title}</span>
                {isOpened && !isSecret && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '6px',
                      right: '6px',
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: COLORS.gold,
                      color: COLORS.textDark,
                      fontSize: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
                    }}
                  >
                    ✓
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '12px',
            background: 'linear-gradient(180deg, #1a0f0a, #120b08)',
            borderRadius: '0 0 12px 12px',
            boxShadow: '0 -2px 6px rgba(0,0,0,0.5)',
          }}
        />
      </div>

      <div style={{ fontSize: isMobile ? '13px' : '14px', opacity: 0.8 }}>
        {openedCount} / 6 books revealed
      </div>

      {secretUnlocked && (
        <div style={{ fontSize: isMobile ? '13px' : '14px', color: COLORS.accent }}>
          Wait — there\'s one more. It\'s glowing. You should probably tap it.
        </div>
      )}

      {activeMessage && (
        <div
          ref={messageRef}
          style={{
            width: '100%',
            maxWidth: '760px',
            background: COLORS.parchment,
            color: COLORS.textDark,
            padding: isMobile ? '18px' : '24px 28px',
            borderRadius: '14px',
            border: `2px solid ${COLORS.gold}`,
            boxShadow: 'inset 0 0 12px rgba(44, 24, 16, 0.2), 6px 6px 0 #1a0e08',
          }}
        >
          <div
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: isMobile ? '18px' : '22px',
              marginBottom: '10px',
            }}
          >
            {activeMessage.title}
          </div>
          <div style={{ fontSize: isMobile ? '15px' : '17px', lineHeight: 1.5 }}>{activeMessage.text}</div>
        </div>
      )}
    </div>
  )
}

function DramaticPageScreen({ isMobile, onNext }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [showButton, setShowButton] = useState(false)
  const bottomRef = useRef(null)

  const lines = useMemo(
    () => [
      { text: 'Jeszerrae stared at the screen.', delay: 0 },
      { text: 'Her eyes narrowed.', delay: 1200 },
      { text: 'Not because of a dragon.', delay: 2400 },
      {
        text: 'Not because some six-foot-something fantasy man with shadow powers finally said how he felt after 400 pages.',
        delay: 3600,
        italic: true,
        size: 'small',
      },
      { text: 'No.', delay: 6200, align: 'center' },
      {
        text: 'It was because her husband — her real, non-fictional, significantly-less-mysterious husband — had built her an entire website.',
        delay: 7200,
        italic: true,
        align: 'center',
      },
      { text: 'A website.', delay: 10000, align: 'center' },
      { text: 'With animations.', delay: 11000, align: 'center' },
      { text: 'He could have just bought a card.', delay: 12200, bold: true },
      { text: 'But no.', delay: 13800, bold: true },
      {
        text: 'And now, at the bottom of this ridiculous page, came the question.',
        delay: 14800,
        bold: true,
        size: 'large',
      },
    ],
    [],
  )

  useEffect(() => {
    const timers = lines.map((line, index) =>
      setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, index + 1))
      }, line.delay),
    )

    const buttonTimer = setTimeout(() => setShowButton(true), 16800)

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
      clearTimeout(buttonTimer)
    }
  }, [lines])

  useEffect(() => {
    if (isMobile && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [visibleCount, showButton, isMobile])

  const baseFontSize = isMobile ? 17 : 19

  const buttonBase = {
    padding: isMobile ? '10px 18px' : '12px 22px',
    fontSize: isMobile ? '14px' : '15px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: COLORS.textDark,
    background: 'linear-gradient(145deg, #C4A35A, #8B6914)',
    border: `2px solid ${COLORS.darkGold}`,
    borderRadius: '999px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    marginTop: isMobile ? '18px' : '24px',
  }

  const buttonHover = {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
  }

  return (
    <div
      style={{
        minHeight: '100dvh',
        padding: isMobile ? '24px 18px' : '48px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '760px',
          background: COLORS.parchment,
          color: COLORS.textDark,
          padding: isMobile ? '28px 22px' : '48px 54px',
          borderRadius: '14px',
          border: `2px solid ${COLORS.gold}`,
          boxShadow: 'inset 0 0 18px rgba(44, 24, 16, 0.2), 8px 8px 0 #1a0e08',
        }}
      >
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: isMobile ? '12px' : '13px', letterSpacing: '0.2em', opacity: 0.7 }}>
            CHAPTER FORTY-SEVEN
          </div>
          <div style={{ position: 'absolute', right: 0, top: 0, fontSize: isMobile ? '12px' : '13px', opacity: 0.6 }}>
            pg. 394
          </div>
        </div>

        <div style={{ marginTop: isMobile ? '18px' : '24px' }}>
          {lines.slice(0, visibleCount).map((line, index) => {
            const fontSize =
              line.size === 'small'
                ? baseFontSize - 2
                : line.size === 'large'
                  ? baseFontSize + 4
                  : baseFontSize

            return (
              <p
                key={index}
                style={{
                  margin: '0 0 14px 0',
                  fontStyle: line.italic ? 'italic' : 'normal',
                  fontWeight: line.bold ? 700 : 400,
                  textAlign: line.align || 'left',
                  fontSize: `${fontSize}px`,
                  lineHeight: 1.6,
                  opacity: 0,
                  animation: 'fadeSlideUp 0.6s ease forwards',
                }}
              >
                {line.text}
              </p>
            )
          })}
        </div>

        {showButton && (
          <div style={{ display: 'flex', justifyContent: 'center', animation: 'fadeSlideUp 0.6s ease forwards' }}>
            <HoverButton baseStyle={buttonBase} hoverStyle={buttonHover} onClick={onNext}>
              TURN THE PAGE →
            </HoverButton>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}

function BigAskScreen({ isMobile, onYes }) {
  const [noCount, setNoCount] = useState(0)
  const [noPos, setNoPos] = useState(null)

  const hearts = useMemo(() => {
    const count = isMobile ? 8 : 12
    return Array.from({ length: count }).map((_, index) => ({
      id: index,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 10 + Math.random() * 6,
      size: isMobile ? 18 + Math.random() * 8 : 22 + Math.random() * 12,
    }))
  }, [isMobile])

  const noMessages = [
    'Seriously?',
    'I built a whole website, Jeszerrae.',
    'The button is going to keep moving.',
    "You're really committing to this bit, huh.",
    'Violet would have said yes by now.',
    'I have snacks. Just saying.',
    "Alright now you're just testing me.",
    'I can do this all day.',
  ]

  function triggerNoButton() {
    const padding = 20
    const buttonWidth = isMobile ? 80 : 100
    const buttonHeight = isMobile ? 40 : 50
    const maxLeft = Math.max(padding, window.innerWidth - buttonWidth - padding)
    const maxTop = Math.max(padding, window.innerHeight - buttonHeight - padding)
    const left = padding + Math.random() * (maxLeft - padding)
    const top = padding + Math.random() * (maxTop - padding)

    setNoPos({ left, top })
    setNoCount((count) => count + 1)
  }

  const yesBase = {
    padding: isMobile ? '12px 26px' : '16px 36px',
    fontSize: isMobile ? '16px' : '18px',
    fontWeight: 700,
    color: COLORS.textDark,
    background: 'linear-gradient(145deg, #C4A35A, #8B6914)',
    border: `2px solid ${COLORS.darkGold}`,
    borderRadius: '999px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    minWidth: isMobile ? '160px' : '200px',
  }

  const yesHover = {
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 24px rgba(0,0,0,0.3)',
  }

  const noBase = {
    padding: isMobile ? '6px 10px' : '8px 12px',
    fontSize: isMobile ? '11px' : '13px',
    color: COLORS.accent,
    background: 'transparent',
    border: `1px solid ${COLORS.accent}`,
    borderRadius: '999px',
    opacity: 0.45,
    transition: 'opacity 0.2s ease, transform 0.2s ease',
  }

  const noHover = {
    opacity: 0.65,
    transform: 'scale(1.02)',
  }

  return (
    <div
      style={{
        minHeight: '100dvh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '24px' : '48px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
            bottom: '-10vh',
            fontSize: `${heart.size}px`,
            color: COLORS.accent,
            opacity: 0.15,
            animation: `floatHeart ${heart.duration}s linear ${heart.delay}s infinite`,
            pointerEvents: 'none',
          }}
        >
          ♥
        </span>
      ))}

      <div
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: isMobile ? '28px' : '42px',
          marginBottom: '10px',
        }}
      >
        Jeszerrae, will you be my Valentine?
      </div>
      <div style={{ fontSize: isMobile ? '14px' : '16px', color: COLORS.accent, fontStyle: 'italic' }}>
        (This is the part where you say yes)
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '12px' : '20px',
          marginTop: isMobile ? '26px' : '32px',
          alignItems: 'center',
        }}
      >
        <HoverButton baseStyle={yesBase} hoverStyle={yesHover} onClick={onYes}>
          Yes ♥
        </HoverButton>

        <HoverButton
          baseStyle={{
            ...noBase,
            position: noPos ? 'fixed' : 'relative',
            left: noPos ? `${noPos.left}px` : undefined,
            top: noPos ? `${noPos.top}px` : undefined,
            zIndex: noPos ? 20 : 1,
          }}
          hoverStyle={noHover}
          onMouseEnter={!isMobile ? triggerNoButton : undefined}
          onClick={isMobile ? triggerNoButton : undefined}
        >
          No
        </HoverButton>
      </div>

      <div
        key={noCount}
        style={{
          marginTop: isMobile ? '18px' : '24px',
          fontSize: isMobile ? '14px' : '16px',
          color: COLORS.error,
          minHeight: '24px',
          animation: noCount > 0 ? 'fadeSlideUp 0.5s ease' : 'none',
        }}
      >
        {noCount > 0 ? noMessages[(noCount - 1) % noMessages.length] : ''}
      </div>
    </div>
  )
}

function ConfettiCanvas({ isMobile }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let animationFrame
    let particles = []
    const particleCount = isMobile ? 100 : 180

    function randomBetween(min, max) {
      return min + Math.random() * (max - min)
    }

    function createParticles(count) {
      const next = []
      for (let i = 0; i < count; i += 1) {
        const size = randomBetween(6, 12)
        next.push({
          x: width / 2 + randomBetween(-width * 0.35, width * 0.35),
          y: height * 0.2 + randomBetween(-height * 0.1, height * 0.1),
          dx: randomBetween(-2.4, 2.4),
          dy: randomBetween(-3.2, -0.8),
          rotation: randomBetween(0, Math.PI * 2),
          rotationSpeed: randomBetween(-0.15, 0.15),
          size,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          shape: Math.random() > 0.5 ? 'rect' : 'circle',
        })
      }
      return next
    }

    function updateCanvasSize() {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    function draw() {
      context.clearRect(0, 0, width, height)
      particles.forEach((particle) => {
        particle.x += particle.dx
        particle.y += particle.dy
        particle.dy += 0.04
        particle.rotation += particle.rotationSpeed

        context.save()
        context.translate(particle.x, particle.y)
        context.rotate(particle.rotation)
        context.fillStyle = particle.color

        if (particle.shape === 'circle') {
          context.beginPath()
          context.arc(0, 0, particle.size / 2, 0, Math.PI * 2)
          context.fill()
        } else {
          context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.6)
        }

        context.restore()
      })

      particles = particles.filter((particle) => particle.y < height + 60)
      animationFrame = requestAnimationFrame(draw)
    }

    particles = createParticles(particleCount)
    draw()

    const secondWave = setTimeout(() => {
      particles = particles.concat(createParticles(particleCount))
    }, 2500)

    window.addEventListener('resize', updateCanvasSize)

    return () => {
      clearTimeout(secondWave)
      window.removeEventListener('resize', updateCanvasSize)
      cancelAnimationFrame(animationFrame)
    }
  }, [isMobile])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}

function FinaleScreen({ isMobile }) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        position: 'relative',
        padding: isMobile ? '24px' : '48px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: isMobile ? '16px' : '20px',
      }}
    >
      <ConfettiCanvas isMobile={isMobile} />

      <div style={{ fontSize: isMobile ? '54px' : '72px', animation: 'bounceIn 0.9s ease', zIndex: 2 }}>
        ♥️
      </div>
      <div
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: isMobile ? '28px' : '40px',
          zIndex: 2,
        }}
      >
        Thanks brah 🤙
      </div>
      <div style={{ fontSize: isMobile ? '14px' : '16px', opacity: 0.8, zIndex: 2 }}>
        (The button literally wouldn\'t let you say no, but still counts.)
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: '620px',
          background: COLORS.parchment,
          color: COLORS.textDark,
          padding: isMobile ? '20px' : '28px 32px',
          borderRadius: '14px',
          border: `2px solid ${COLORS.gold}`,
          boxShadow: 'inset 0 0 12px rgba(44, 24, 16, 0.2), 8px 8px 0 #1a0e08',
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: isMobile ? '16px' : '18px', marginBottom: '10px' }}>
          you can close this now 🤙
        </div>
        <div style={{ fontSize: isMobile ? '16px' : '18px', fontWeight: 700, marginBottom: '10px' }}>
          I\'ve got plans for us.
        </div>
        <div style={{ fontSize: isMobile ? '14px' : '16px', marginBottom: '6px' }}>— Your husband</div>
        <div style={{ fontSize: isMobile ? '12px' : '14px', opacity: 0.7 }}>
          (the one who built a website instead of buying a card)
        </div>
      </div>

      <div style={{ fontSize: isMobile ? '11px' : '12px', opacity: 0.3, marginTop: '12px', zIndex: 2 }}>
        No dragons were harmed in the making of this website. Your husband\'s dignity is another story.
      </div>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState(0)
  const isMobile = useIsMobile()

  return (
    <div style={{ minHeight: '100dvh', background: COLORS.background, color: COLORS.textLight }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;900&family=Crimson+Text:wght@400;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; }
        html { -webkit-text-size-adjust: 100%; }
        body {
          margin: 0;
          font-family: 'Crimson Text', serif;
          background: ${COLORS.background};
          color: ${COLORS.textLight};
          -webkit-font-smoothing: antialiased;
        }
        #root { min-height: 100dvh; }
        button {
          font-family: inherit;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }
        .tap { -webkit-tap-highlight-color: transparent; }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { transform: scale(1.08); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(196,163,90,0.4), 0 0 40px rgba(196,163,90,0.2); }
          50% { box-shadow: 0 0 30px rgba(196,163,90,0.7), 0 0 60px rgba(196,163,90,0.4); }
        }
        @keyframes floatHeart {
          0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.15; }
          90% { opacity: 0.15; }
          100% { transform: translateY(-20vh) rotate(20deg); opacity: 0; }
        }
        @keyframes coverIn {
          0% { transform: scale(0.85) rotate(-1deg); opacity: 0; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
      `}</style>

      {screen === 0 && <BookCoverScreen isMobile={isMobile} onOpen={() => setScreen(1)} />}
      {screen === 1 && <BookshelfScreen isMobile={isMobile} onSecret={() => setScreen(2)} />}
      {screen === 2 && <DramaticPageScreen isMobile={isMobile} onNext={() => setScreen(3)} />}
      {screen === 3 && <BigAskScreen isMobile={isMobile} onYes={() => setScreen(4)} />}
      {screen === 4 && <FinaleScreen isMobile={isMobile} />}
    </div>
  )
}
