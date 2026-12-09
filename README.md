# awesome-uiux-glossary

An interactive, self-contained, single-file HTML glossary of 151 UI/UX and interaction terms across 21 categories, each with a live demo.

Despite the name, this is an interactive glossary rather than a typical awesome link list.

Live: [https://awesome-uiux-glossary.vercel.app](https://awesome-uiux-glossary.vercel.app) (interactive demos for every term, in English, Korean and Chinese)

This README holds the full glossary in English, so you can read every term and definition here.

## Contents

1. [Input feel & interaction precision](#input-feel--interaction-precision) (11 terms)
2. [Responsiveness & motion](#responsiveness--motion) (9 terms)
3. [State management & continuity](#state-management--continuity) (6 terms)
4. [Software architecture & reliability](#software-architecture--reliability) (8 terms)
5. [HCI & cognition](#hci--cognition) (9 terms)
6. [Information architecture & navigation](#information-architecture--navigation) (5 terms)
7. [Visual perception & attention](#visual-perception--attention) (8 terms)
8. [Ergonomics](#ergonomics) (2 terms)
9. [Visual craft & typography](#visual-craft--typography) (7 terms)
10. [Accessibility & inclusive design](#accessibility--inclusive-design) (2 terms)
11. [AI interaction design](#ai-interaction-design) (3 terms)
12. [Game feel](#game-feel) (3 terms)
13. [Formal methods & logic](#formal-methods--logic) (4 terms)
14. [Visual styles](#visual-styles) (10 terms)
15. [Lighting & texture](#lighting--texture) (10 terms)
16. [Animation](#animation) (8 terms)
17. [Mouse interactions](#mouse-interactions) (10 terms)
18. [Scrolling](#scrolling) (9 terms)
19. [Typography effects](#typography-effects) (10 terms)
20. [Layout](#layout) (10 terms)
21. [UX patterns](#ux-patterns) (7 terms)

## Input feel & interaction precision

How a UI receives finger and mouse input. The feeling that something “sticks to your hand” mostly comes from here.

### Touch tolerance (hit slop · touch target)

Fingers are much blunter than a cursor. So you give a little slack: a press slightly outside the visible icon still counts as a hit.

### Hysteresis

Use different thresholds for switching on and switching off, so a value hovering near the boundary doesn’t make the state flicker.

### Input buffering

Don’t drop input that arrives when you can’t accept it yet. Remember it briefly and run it the moment you can.

### Gesture disambiguation

Decide within the first few pixels and milliseconds whether the same finger movement is a tap, a scroll, or a swipe. Once decided, lock to that gesture.

### Pointer capture

The element where a drag started keeps receiving events until release, even if the finger or mouse leaves the element. On the web you turn it on with <code>element.setPointerCapture()</code>.

### Pointer cancellation (pointercancel)

A press has to be undoable. Let people cancel by sliding the finger away (WCAG 2.5.2), and when the system takes over the gesture and fires <code>pointercancel</code>, release the pressed state.

### Haptic feedback

Tell the hand “done” with a vibration. Keep it short and light, and only for meaningful moments.

### Momentum scrolling (inertial scrolling)

A scroll that inherits your release velocity, keeps gliding, and slows gradually as if against friction.

### Scroll snapping

When scrolling ends, it lands exactly on a fixed point such as the start of a card. Implemented with CSS <code>scroll-snap-type</code>.

### Rubber-banding (overscroll bounce)

Drag past the end and it stretches a little with resistance, then springs back. Instead of hitting a wall, elasticity says “this is the end.”

### Hover intent

Work out whether the mouse is just passing through or really means to stay on an item, using dwell time or movement direction (the triangle aimed at the submenu).

## Responsiveness & motion

The craft of making things feel fast, and of explaining relationships through motion.

### Perceived latency

The time users feel is slow, not the actual processing time. Instant pressed feedback, skeletons, and progress indicators make the same real duration feel shorter.

### Frame pacing (frame-time consistency)

Smoothness depends more on how even the gaps between frames are than on average FPS. At the same average FPS, gaps jumping between 16ms and 50ms look choppy.

### Spring animation

Physics-based motion defined by stiffness, damping, and mass instead of a duration and easing curve. If the target changes midway, it inherits the current velocity and turns naturally.

### Interruptible animation

If the user acts again before an animation ends, don’t make them wait. Start moving in the new direction from the current position.

### Velocity continuity

The velocity at release should carry into the start of the next animation. If it breaks, it feels like a jolt, as if you’d switched to a different motion.

### Object constancy

The same thing should look like the same thing after the screen changes. If items move instead of teleporting when you sort or filter, the eye can follow “that one went over there.”

### Spatial continuity

Screen transitions respect the spatial relationship of where you came from and where you’re going. That builds a map of the app in the user’s head.

### Optimistic update (optimistic UI)

Don’t wait for the server. Assume success and update the screen first, then roll back and tell the user if it fails.

### Progressive rendering

Don’t show a blank screen until everything is ready. Draw what’s ready first, piece by piece.

## State management & continuity

Keeping people from losing their place, their work-in-progress, or where they are.

### Scroll anchoring

When content is inserted above where you’re reading, the scroll position is adjusted so the line you were on doesn’t get pushed off screen. CSS <code>overflow-anchor</code> controls this behavior.

### Scroll restoration

Go from a list to a detail screen and back, and you land exactly where you were. On the web this is handled with <code>history.scrollRestoration</code> and positions you save yourself.

### State persistence

Save the state the user created (a draft, filters, the selected tab) so it survives a refresh or quitting the app.

### State restoration

Rebuild the previous screen exactly as it was from saved state. If persistence is storing, restoration is bringing it back to life.

### Focus management

Move focus, the “current position” for keyboard and screen-reader users, to follow changes on screen. Opening a modal moves it inside; closing returns it to the button that opened it.

### Resumption lag

The time it takes to get your hands moving again on the original task after an interruption. The term comes from task-interruption research.

## Software architecture & reliability

Design that keeps a UI honest on networks that are slow, drop out, and deliver things out of order.

### Graceful degradation

When some feature fails or isn’t supported, the whole thing doesn’t collapse; it keeps working in a plainer form. You start from the full experience and build fallbacks beneath it.

### Progressive enhancement

Start with a baseline (HTML) that works everywhere, then layer CSS and JS on top only where supported. The result resembles graceful degradation, but you build in the opposite direction.

### Local-first software

The primary copy of the data lives on your device, and the server only helps devices sync. Offline operation, instant response, and data ownership come by default. Merging edits from several devices usually relies on CRDTs.

### Offline-first

Design with “no network” as the default state, not an exception. Queue requests and send them when you’re back online. It also works for apps where the server is the source of truth, so its scope is narrower than local-first.

### Idempotency

Sending the same request once or many times gives the same result, which makes retrying safe.

### Race condition

A bug where the outcome depends on the order in which tasks finish, that is, on timing. If a later request arrives first, the wrong screen stays.

### Eventual consistency

A guarantee that replicas may briefly show different values, but once new writes stop they all converge to the same value.

### FSM (Finite State Machine)

A model where a system has a finite set of states and only the events that lead from one state to another are allowed. It eliminates the “impossible states” that arise from combinations of booleans like <code>isLoading</code> and <code>isError</code>.

## HCI & cognition

Concepts about how people build a mental model of a UI, and how they slip up.

### Direct manipulation

Instead of typing commands or numbers, you grab and move things on screen directly and see the result immediately. The concept was named by Ben Shneiderman in 1983.

### Natural mapping

The layout of the controls resembles the layout of the results, so you can tell what moves what without any explanation. A signature concept from Don Norman’s <em>The Design of Everyday Things</em>.

### Affordance (and signifier)

The possibilities for how a thing can be used. In UI, “affordance” usually refers to a cue that signals that possibility, which Norman calls a signifier.

### Gulf of execution

The distance between what you want to do and how to do it in the system. If you can’t tell where to click, this gulf is wide.

### Gulf of evaluation

How hard it is to tell what state the system is in now, or whether your action worked.

### Mode error

A mistake that happens when the same action gives different results depending on the mode and the user misjudges which mode they’re in.

### Cognitive offloading

Hand the remembering and calculating to the screen and tools instead of the head. The UI shows what the user would otherwise have to memorize.

### Viscosity (Cognitive Dimensions of Notations)

How many other places you have to change to make one small change; resistance to change. A term from Thomas Green’s Cognitive Dimensions of Notations framework.

### Premature commitment (Cognitive Dimensions)

Being forced to make a decision before you have the information you need. Also a term from the Cognitive Dimensions framework.

## Information architecture & navigation

How people find information, and how to design the path they take.

### Information scent

How well a link or label gives the feeling that “clicking this will get me what I’m looking for.” A core concept of information foraging theory.

### Information foraging theory

Describes how people seek information as animals forage for food, weighing the value gained against the cost. A theory laid out in the 1990s by Peter Pirolli and Stuart Card at Xerox PARC.

### Progressive disclosure

Show only what’s essential at first, and let people expand advanced features when they need them.

### Faceted navigation (faceted search)

Find things by combining several independent attributes (facets) such as color, size, and price, filtering as you go. The count next to each option tells you where to go.

### Semantic distance

How far the user’s words and thoughts are from the words and concepts the UI uses. The farther, the more it costs to translate in their head. A term Hutchins, Hollan, and Norman used in their 1985 analysis of direct manipulation.

## Visual perception & attention

What the eye actually sees, and what it misses.

### Change blindness

A change that happens during a flicker or a break in gaze goes unnoticed, even if it’s fairly large.

### Inattentional blindness

If you’re focused on something else, you can completely fail to see an unexpected object right in front of you. Famous from Simons and Chabris’s 1999 “gorilla experiment.”

### Attentional capture

Motion, sudden appearance, and flicker grab attention regardless of intent. Because they’re so strong, use them only where truly needed.

### Salience effect (visual pop-out)

Whatever differs from its surroundings in color, size, or shape stands out instantly, and so tends to be judged more important.

### Figure–ground

The Gestalt principle of perceiving what is in front (figure) and what is behind (ground). If the distinction is ambiguous, the hierarchy of the screen falls apart.

### Visual weight

The bigger, higher in contrast, more saturated, and denser an element is, the “heavier” it becomes and the more it pulls the eye. Balance and hierarchy on screen are built from this weight.

### Visual rhythm

Spacing, size, and elements repeat and vary regularly, which creates flow. The rule has to come first for the variation to read as emphasis.

### Perceptual uniformity

The property that spacing that is numerically equal also looks equal to the eye. HSL lacks it; OKLCH and CIELAB come close.

## Ergonomics

Two laws that predict hand movement with a formula.

### Fitts's law

The time to reach a target grows as the distance grows and as the target gets smaller. Commonly written MT = a + b · log₂(D/W + 1), and the log term is called the index of difficulty, ID.

### Steering law (Accot–Zhai)

The time to follow a narrow tunnel without leaving it is proportional to its length and inversely proportional to its width. For a uniform tunnel, T = a + b · (A/W). Laid out by Accot and Zhai in 1997.

## Visual craft & typography

Details that fix things that are numerically right but look wrong to the eye.

### Optical alignment

When alignment that is correct by the numbers looks off to the eye, nudge it to suit the eye.

### Optical centering

When a shape’s visual center of mass differs from the geometric center of its box, shift it so it looks centered to the eye.

### Optical sizing

Even in the same typeface, the design differs: heavier strokes and looser spacing at small sizes, finer and tighter at large sizes. Variable fonts expose this through the <code>opsz</code> axis.

### Overshoot

Round letters like O and S, and pointed ones like A, are drawn slightly past the baseline and cap height. Otherwise they look small next to a flat H.

### Baseline alignment

Align letters of different sizes on the baseline, the line the letters sit on, not on the middle of their boxes.

### Tabular figures (tabular numbers)

Make all digits the same width so positions don’t jiggle when values change and digits line up vertically. In CSS, turn it on with <code>font-variant-numeric: tabular-nums</code>.

### Kerning

Adjust the space between specific letter pairs such as AV, To, and LT so it looks even. Different from tracking (CSS <code>letter-spacing</code>), which changes all spacing at once.

## Accessibility & inclusive design

Making things usable by everyone, in any situation.

### Dynamic Type (dynamic font size)

The app follows the text size the user enlarged in system settings. Apple calls this Dynamic Type; on the web, <code>rem</code> units and the browser’s default font size play the same role.

### Situational impairment

People without a disability still have temporarily limited abilities because of circumstances: carrying bags in one hand, under strong sunlight, in a noisy place, on a shaking bus.

## AI interaction design

Design concepts for when people and AI share the work.

### Mixed-initiative interaction

An interaction where the person and the system (AI) take turns leading. The system can propose first, but the person can accept, ignore, or take over at any time. Eric Horvitz’s 1999 paper “Principles of Mixed-Initiative User Interfaces” is the standard reference.

### Adjustable autonomy

The user sets, step by step, how much the AI may handle on its own. There are levels such as only suggesting, asking before acting, and acting then reporting.

### Trust calibration

Make the user’s trust in the system match the system’s real capability. Both over-trust and under-trust are failures. The standard reference is Lee and See’s 2004 paper on automation.

## Game feel

Game-dev terms from @poteto’s list. They apply just as well to the “feel” of app UI.

### Coyote time

For a very short time (usually around 0.1s) after running off the end of a platform, a jump is still accepted. The name comes from the Looney Tunes coyote, who hangs in mid-air past the cliff edge before falling.

### Hitstop (hit stop · hit pause)

Freeze the screen or the character for a few frames at the moment an attack lands. That brief pause creates the “weight” of the impact.

### Impact frame

A treatment that inverts the screen for 1–2 frames at the moment of collision, or switches to a high-contrast silhouette or flash, to emphasize impact. Used in animation and games.

## Formal methods & logic

Distributed-systems and formal-verification terms from @poteto’s list. The vocabulary for “will this UI ever finish, and can it get tangled up?”

### Liveness

The property that “something good eventually happens.” A request that was sent eventually gets a response, and someone waiting eventually gets their turn. It pairs with safety, which says “nothing bad ever happens.”

### Deadlock freedom

A guarantee that deadlock, where everyone waits on resources held by others and no one can progress, never occurs. Because it takes the form “never reach a bad state,” it is classified as a safety property.

### Linearizability

A strong consistency model in which concurrent operations must appear to have run one at a time, each at a single instant between its call and its response. Defined by Herlihy and Wing in 1990.

### Vacuously true

A statement like “every X is Y” is automatically true when there are no X at all, since there is no counterexample.

## Visual styles

From @ethan11O1’s list (Visual Styles). Names for the overall “vibe” of a screen. Know the name and you can ask for it precisely, from an AI or a designer.

### Bento grid

A layout that fits cards of different sizes into one grid with no gaps, like the compartments of a Japanese bento box. Size expresses hierarchy: big cards are the main point, small cards are supporting information.

### Glassmorphism

A style that blurs whatever is behind a translucent surface so it looks like frosted glass. The background shows through softly, and a thin, bright border forms the glass edge.

### Neumorphism (soft UI)

A style that gives a surface the same color as its background plus a light shadow and a dark shadow, so it looks softly raised or pressed in. The blurry edges make it weak on accessibility.

### Claymorphism

A plump, 3D, clay-like style. Built by layering a large corner radius, an outer shadow, an inner light shadow, and an inner dark shadow.

### Neobrutalism

A deliberately raw style with thick black borders, hard unblurred shadows, and strong primary colors. It wins on crispness and personality instead of softness.

### Mesh gradient

A gradient where colors from several points blend smoothly. Unlike a linear gradient between two colors, color seems to bleed across the whole surface. On the web it’s usually faked by layering several radial gradients (radial-gradient).

### Aurora gradient

A gradient where a few blurry blobs of color drift slowly and look like an aurora (northern lights). If mesh gradients are static, motion is the whole point of an aurora.

### Film grain (noise texture)

An effect that lays fine grain noise over the screen to give a rough, film-photo texture. A side benefit is that it hides the banding that appears in smooth gradients.

### Halftone

A print technique that renders light and dark with one ink by changing only the size of the dots. Large dots for dark areas, small dots for light ones. In digital design it gives a retro or comic feel.

### Duotone

Renders an image’s brightness using values between just two colors. Dark areas get color A, light areas color B. It gives different photos a unified look.

## Lighting & texture

From @ethan11O1’s list (Lighting & Texture). Vocabulary for adding light, shadow, and surface feel to a flat screen.

### Glow effect

An effect that looks like light bleeding out from an element’s edges. Made with a colored shadow (box-shadow) with a large blur, or with drop-shadow. Most effective on dark backgrounds.

### Inner shadow

A shadow cast on the inner edge of an element. The surface looks pressed in, so it signals “a field you type into” or “a pressed state.” It’s CSS <code>box-shadow: inset</code>.

### Layered shadows

Instead of one shadow, you stack several with different sizes and blurs. Real shadows are dark and tight near the contact point and lighter and wider farther away, so this looks far more natural.

### Ambient shadow

A wide, soft shadow caused by light coming from all around rather than from one direction. It’s usually layered together with a distinct “key light shadow.”

### Backdrop blur

An effect that blurs the content “behind” an element. Implemented with CSS <code>backdrop-filter: blur()</code>. Unlike <code>filter: blur()</code>, it blurs what’s behind the element, not the element itself.

### Spotlight effect

An effect that lights up or hides everything except the area around the cursor, as if lit by a flashlight. Information appears as much as the user explores.

### Gradient border

A border painted with a gradient rather than a solid color. CSS <code>border-image</code> can’t be used with rounded corners, so it’s usually built by stacking two backgrounds (padding-box and border-box).

### Specular highlight

A small bright dot or streak where a light source reflects off a smooth surface like a mirror. With it, an object reads as glass, plastic, or metal.

### Chromatic aberration

The optical phenomenon where a lens bends each color (wavelength) slightly differently, so the red, green, and blue images look misaligned. In UI, you deliberately offset the RGB channels slightly for a cyber or glitch feel.

### Liquid glass

Unlike frosted glass that merely blurs the background, it’s a glass look that bends the content behind it like a lens (refraction) while light gathers at the edges. The name became widely known when Apple made it the design language of its 2025 operating systems.

## Animation

From @ethan11O1’s list (Animation). Spring, overshoot, hitstop, and impact frame are already in earlier categories, so this one carries the remaining 8.

### Staggered animation

Instead of moving several elements at once, you move them one after another with small time offsets. The eye can follow the flow and register the elements one by one.

### Easing

How an animation’s speed changes over time. Even for the same distance and time, it feels completely different whether it starts slow and speeds up (ease-in) or starts fast and slows to a stop (ease-out).

### Fade in

An effect that fades something in gradually by raising opacity from 0 to 1. The simplest and safest way to make something appear.

### Slide in

An entrance where an element slides in from a screen edge or a nearby position. It tells you where it came from, so it’s good to send it back to the same place when it disappears.

### Scale animation

Makes something appear and disappear while growing or shrinking. Where it grows from (transform-origin) matters; growing from the button that was pressed shows where the element came from.

### Morphing

A transformation where one shape changes into another without a break. Built by gradually moving the coordinates of the points from the start shape to the end shape. It gives the continuity of the same element only changing shape.

### Shared element transition

A transition where the same element that exists on both screens (a thumbnail, a title, etc.) travels from one position to another during the screen change. A signature way of creating spatial continuity; on the web it can also be done with the View Transitions API.

### FLIP animation (First, Last, Invert, Play)

A technique that makes layout-change animations easy. Measure the first position (First) and the changed position (Last), use a transform to put it back at the first position (Invert), then play by releasing that transform (Play). Introduced under this name by Paul Lewis.

## Mouse interactions

From @ethan11O1’s list (Mouse Interactions). Techniques that create a “living” feel on desktops where a cursor moves. Always keep in mind that touch devices have no hover.

### Magnetic button

An effect where a button gets pulled slightly toward the cursor as it approaches. It also makes the button visually larger and easier to press (Fitts’s law).

### 3D tilt (perspective tilt)

An effect where a card tilts with perspective depending on the cursor position. CSS <code>perspective</code> and <code>rotateX/rotateY</code> are driven by the cursor position.

### Hover reveal

A pattern where hidden content or actions appear when you hover. Hover exists only with a mouse, so if you put important information or actions only behind hover, touch and keyboard users can’t see them.

### Hover lift

On hover, a card lifts slightly and its shadow grows. It’s a signal that “this can be pressed,” and it adds depth.

### Cursor trail

An effect that leaves the path the cursor traveled as fading lines or dots. The speed and direction of the movement become visible.

### Custom cursor

Uses a hand-built cursor instead of the default arrow. Usually you hide the cursor and draw an element that follows its position. If it lags behind, control becomes awkward, and it undermines touch and accessibility settings.

### Image magnifier (local zoom)

Instead of enlarging the whole image, it magnifies only the part around the cursor. You can see detail while keeping the overall context.

### Ripple effect

Feedback where a circle spreads like a ripple from the point you pressed. A signature Material Design effect that confirms “my input landed right there.”

### Particle trail

Small particles are continually spawned along the cursor, spread, fall, and fade. If a cursor trail is one line, particles are many objects, each with its own speed and lifetime.

### Cursor-following gradient

An effect where the center of a gradient follows the cursor position. It gives an element dynamic lighting, as if light were shining on it. Built by feeding the cursor coordinates into CSS variables <code>--x</code> and <code>--y</code>.

## Scrolling

From @ethan11O1’s list (Scrolling). Scroll snap is already covered, so this one carries the remaining 9.

### Parallax scrolling

A scroll effect that gives depth by moving the background and foreground at different speeds. Distant things move slowly, near things move fast. Overdo it and it can cause motion sickness.

### Scroll reveal

An animation that plays when an element enters the screen. Usually detected with the Intersection Observer API (a browser feature that tells you whether an element is visible). The content must not stay hidden if JS fails.

### Scroll-driven animation

Scroll position, not time, sets the animation’s progress. Scroll up and it plays in reverse. In modern browsers it’s done without JS using CSS <code>animation-timeline: scroll()</code>.

### Sticky scroll (position: sticky)

During part of a scroll, an element sticks to the screen and follows along. Implemented with CSS <code>position: sticky</code>. Once it leaves its parent’s area, it gets pushed up with it.

### Horizontal scroll

Content that continues horizontally. On a screen where vertical scrolling is the default it’s hard to discover, so give a cue by showing part of the next card, or with arrows or a scrollbar.

### Scroll progress indicator

Shows how much of the current document you’ve read with a bar or ring. On a long piece it tells you “about where you are,” which narrows the gulf of evaluation.

### Scroll scrubbing

Controlling the playback position of a video or animation with scrolling (scrubbing is rubbing along the timeline by hand). The scroll position is the playback time.

### Scrollytelling

A blend of scroll and storytelling. As the text scrolls in steps, the graphic pinned beside it changes to match each step and leads the story.

### Infinite scroll

Reaching the bottom automatically loads the next items, so the list goes on endlessly. Convenient for browsing, but you can’t reach the footer, it’s easy to lose your place, and it’s hard to find a target spot.

## Typography effects

From @ethan11O1’s list (Typography). Effects that move or process letters. Use them only as far as they don’t get in the way of reading.

### Kinetic typography

Typography where the letters themselves move to convey meaning. Size, position, and weight change over time to express emotion and rhythm.

### Typewriter effect

Letters appear one at a time as if being typed. Slower than reading speed is frustrating, and for screen readers you must provide the full sentence separately so they don’t read the intermediate states.

### Text scramble

An effect where letters are shuffled into random characters and then settle one by one into the right letter. It looks like a hacking screen or a decoding sequence.

### Gradient text

Fills letters with a gradient. In CSS you lay a gradient on the background and clip it to the letter shapes with <code>background-clip: text</code>. Contrast is safe only in large headings.

### Text reveal (masked reveal)

Letters are pushed up from behind a mask, or revealed as the mask lifts. Compared with a plain fade, it adds direction and a line-by-line structure.

### Text marquee

A horizontal band where text flows continuously in one direction and loops back to the start. Moving text is hard to read and steals attention, so let users control the speed and pausing.

### Count-up animation

A presentation where a number counts up from 0 to a target value. Use tabular digits so the width doesn’t jiggle as it counts, and ease out so it slows toward the end.

### Variable font animation

A variable font is a typeface whose axes, such as weight (wght) and width (wdth), can be adjusted continuously. Animate those values over time or with the cursor and the letter shapes change smoothly.

### Text stroke (outlined text)

Letters drawn as an outline only, with no fill. In CSS, use <code>-webkit-text-stroke</code>. It’s hard to read at thin weights or small sizes, so it’s safest only in large headings.

### Glitch effect

An effect that slices letters or an image into pieces, misaligns them, and splits the colors, as if a digital signal were corrupted. Used on error screens or for a cyber mood. Repeated flashing carries a photosensitive-seizure risk, so be careful.

## Layout

From @ethan11O1’s list (Layout). Names for patterns that divide up the screen.

### Masonry layout

A layout that stacks cards of varying height across several columns with no gaps. The name comes from a mason laying bricks. Putting each card into the shortest column is the common method.

### Split screen

Divides the screen in two to show different content side by side. Suits pairs such as comparisons, choices, or an editor and its preview. Stacks vertically on narrow screens.

### Asymmetric layout

A composition that deliberately shifts the weight to one side instead of matching left and right. White space and size contrast create tension and a flow for the eye, but the visual balance still has to hold.

### Hero section

The very top of the page, the area you see first without scrolling. It must say what it is (headline), why it’s good (subline), what to do (CTA, Call To Action button), and what it looks like (visual), all at once.

### Sticky navigation

Navigation that stays on screen as you scroll. Convenient because you can always move, but it takes up screen space, and when you jump to an in-page link the target can be hidden under the bar.

### Responsive grid

A grid whose column count changes automatically to fit the screen (container) width. In CSS Grid, write <code>repeat(auto-fit, minmax(160px, 1fr))</code> and you don’t need media queries.

### FAB (Floating Action Button)

A round primary-action button floating over the content. It keeps the single most important action on the screen (create new) always within reach. It needs spacing so it doesn’t cover content at the bottom.

### Bottom sheet

A panel that rises from the bottom of the screen. It can be operated in the thumb’s reach, and you drag it to change height (peek, half, full) or pull it down to close it.

### Drawer (side panel)

A panel that slides out from the side of the screen. It hides primary navigation or settings until needed. Either it overlays the content (overlay) or pushes the content aside (push).

### Lightbox

A screen that shows an enlarged image or video over a dark backdrop when you tap a thumbnail. To be usable it needs close, previous/next, keyboard control, and focus return.

## UX patterns

From @ethan11O1’s list (UX Patterns). Drag and drop, progressive disclosure, rubber band, coyote time, optimistic UI, and perceived latency are already covered, so this one carries the remaining 7.

### Command palette

Find and run any command in the app from a single search box opened by a shortcut. You don’t have to memorize where menus are; type part of the name. It gives experts speed and beginners discoverability at once.

### Autocomplete

Suggests possible values in a list as you type. It reduces typing and typos. You must be able to navigate and select from the list with the keyboard, and assistive technology needs to be told about the combobox role (ARIA, Accessible Rich Internet Applications).

### Debounce

When events keep arriving, run once only when things have been quiet for a set time after the last event. Running at fixed intervals instead is throttle.

### Inline editing

Instead of navigating to a separate edit screen, you click a value and fix it right where it is. Enter to save and Esc to cancel feel natural.

### Undo pattern

Instead of blocking a risky action with an “Are you sure?” dialog, run it right away and give a chance to undo. Confirmation dialogs get dismissed out of habit, but undo actually fixes mistakes.

### Long press

Holding a button down for a set time triggers a different action. Because it’s a hidden action, it’s hard to discover, so it needs a progress indicator and an alternative (such as a menu button).

### Swipe actions

Swipe a list row sideways and shortcut actions like delete and archive appear. It’s fast but an invisible gesture, so offer the same actions via keyboard and buttons too.

## Credits

The term lists come from these posts on X:

- [@JaceSpidoodle](https://x.com/JaceSpidoodle/status/2129396769113112592): Chinese term list
- [@poteto](https://x.com/poteto/status/2128224903812006072): "learn new words" list
- [@ethan11O1](https://x.com/ethan11o1/status/2130059780110631015): "85 Vibe Coding terms"

## License

[MIT](LICENSE) © 2026 jassonbla
