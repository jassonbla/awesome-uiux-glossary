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

**In the UI:** Even a 24px icon gets a real hit area of 44×44pt (Apple HIG recommendation) or 48×48dp (Material Design recommendation).

### Hysteresis

Use different thresholds for switching on and switching off, so a value hovering near the boundary doesn’t make the state flicker.

**In the UI:** The header shrinks once you scroll past 60px, and only grows back after you scroll up above 40px. A thermostat works the same way.

### Input buffering

Don’t drop input that arrives when you can’t accept it yet. Remember it briefly and run it the moment you can.

**In the UI:** A jump pressed just before landing fires the instant you land. Keystrokes typed while an app is switching screens don’t vanish either.

### Gesture disambiguation

Decide within the first few pixels and milliseconds whether the same finger movement is a tap, a scroll, or a swipe. Once decided, lock to that gesture.

**In the UI:** Even if you drag a list row at an angle, within the first 8–10px it’s settled as a vertical scroll or a horizontal swipe (delete), and from then on it moves on that axis only.

### Pointer capture

The element where a drag started keeps receiving events until release, even if the finger or mouse leaves the element. On the web you turn it on with <code>element.setPointerCapture()</code>.

**In the UI:** Hold a slider handle and stray far above or below it, and the value still follows. Let go outside and the drag still ends cleanly.

### Pointer cancellation (pointercancel)

A press has to be undoable. Let people cancel by sliding the finger away (WCAG 2.5.2), and when the system takes over the gesture and fires <code>pointercancel</code>, release the pressed state.

**In the UI:** Press “Delete”, slide your finger off and release, and nothing runs. If a press turns into a scroll, the pressed highlight clears.

### Haptic feedback

Tell the hand “done” with a vibration. Keep it short and light, and only for meaningful moments.

**In the UI:** The “tick” when an iPhone picker moves one notch, the “thump” when a long press opens a menu.

### Momentum scrolling (inertial scrolling)

A scroll that inherits your release velocity, keeps gliding, and slows gradually as if against friction.

**In the UI:** Flick a list with your finger and it glides for a while before stopping. Drag slowly and let go, and it stops almost at once.

### Scroll snapping

When scrolling ends, it lands exactly on a fixed point such as the start of a card. Implemented with CSS <code>scroll-snap-type</code>.

**In the UI:** However a horizontal card carousel stops, one card ends up aligned to the left edge.

### Rubber-banding (overscroll bounce)

Drag past the end and it stretches a little with resistance, then springs back. Instead of hitting a wall, elasticity says “this is the end.”

**In the UI:** Pull down past the top of an iOS list and it stretches, then snaps back. Pull-to-refresh is built on top of this.

### Hover intent

Work out whether the mouse is just passing through or really means to stay on an item, using dwell time or movement direction (the triangle aimed at the submenu).

**In the UI:** In a mega menu, move diagonally toward the submenu and the menu doesn’t switch even if you graze other items on the way. The technique became famous through Amazon’s dropdown menu.

## Responsiveness & motion

The craft of making things feel fast, and of explaining relationships through motion.

### Perceived latency

The time users feel is slow, not the actual processing time. Instant pressed feedback, skeletons, and progress indicators make the same real duration feel shorter.

**In the UI:** A common rule of thumb is Jakob Nielsen’s response-time limits. Within about 0.1s feels instant, within 1s keeps the flow of thought unbroken, and past 10s attention wanders.

### Frame pacing (frame-time consistency)

Smoothness depends more on how even the gaps between frames are than on average FPS. At the same average FPS, gaps jumping between 16ms and 50ms look choppy.

**In the UI:** The “jank” of a frame occasionally slipping during a scroll. A game’s “frame limit” setting exists to even out those gaps.

### Spring animation

Physics-based motion defined by stiffness, damping, and mass instead of a duration and easing curve. If the target changes midway, it inherits the current velocity and turns naturally.

**In the UI:** The bouncy rise of an iOS sheet, spring transitions in Framer Motion or SwiftUI.

### Interruptible animation

If the user acts again before an animation ends, don’t make them wait. Start moving in the new direction from the current position.

**In the UI:** Tap a rising sheet again midway and it starts going down from right there.

### Velocity continuity

The velocity at release should carry into the start of the next animation. If it breaks, it feels like a jolt, as if you’d switched to a different motion.

**In the UI:** Fling a card and it flies off at the speed you threw it, then settles into place. Release it gently and it eases in slowly.

### Object constancy

The same thing should look like the same thing after the screen changes. If items move instead of teleporting when you sort or filter, the eye can follow “that one went over there.”

**In the UI:** Sort a table and the rows slide to their new places. This is also why D3 data visualizations bind data to elements by key.

### Spatial continuity

Screen transitions respect the spatial relationship of where you came from and where you’re going. That builds a map of the app in the user’s head.

**In the UI:** Tap a photo thumbnail and it grows in place into the detail screen; close it and it shrinks back to where it was.

### Optimistic update (optimistic UI)

Don’t wait for the server. Assume success and update the screen first, then roll back and tell the user if it fails.

**In the UI:** The Like heart fills the moment you tap. If it fails, it empties again and a “Couldn’t save that” toast appears.

### Progressive rendering

Don’t show a blank screen until everything is ready. Draw what’s ready first, piece by piece.

**In the UI:** HTML streaming, images that go from blurry to sharp, a screen that appears one React Suspense boundary at a time.

## State management & continuity

Keeping people from losing their place, their work-in-progress, or where they are.

### Scroll anchoring

When content is inserted above where you’re reading, the scroll position is adjusted so the line you were on doesn’t get pushed off screen. CSS <code>overflow-anchor</code> controls this behavior.

**In the UI:** An ad or image above loads late, and the paragraph you were reading stays put.

### Scroll restoration

Go from a list to a detail screen and back, and you land exactly where you were. On the web this is handled with <code>history.scrollRestoration</code> and positions you save yourself.

**In the UI:** Open the 300th post in a feed, go back, and you see the 300th post again.

### State persistence

Save the state the user created (a draft, filters, the selected tab) so it survives a refresh or quitting the app.

**In the UI:** A half-written comment is still there after a refresh. Use <code>localStorage</code>, IndexedDB, or a server-side draft.

### State restoration

Rebuild the previous screen exactly as it was from saved state. If persistence is storing, restoration is bringing it back to life.

**In the UI:** Even after iOS evicts a background app from memory and you reopen it, you return to the same tab, the same search query, the same scroll position.

### Focus management

Move focus, the “current position” for keyboard and screen-reader users, to follow changes on screen. Opening a modal moves it inside; closing returns it to the button that opened it.

**In the UI:** When a dialog opens, focus goes to the first button, Tab cycles only within the dialog, and closing with Esc returns focus to the original button.

### Resumption lag

The time it takes to get your hands moving again on the original task after an interruption. The term comes from task-interruption research.

**In the UI:** That “where was I?” moment after checking a notification. Shorten it by keeping the cursor position, highlighting the last edit, or adding a “Pick up where you left off” button.

## Software architecture & reliability

Design that keeps a UI honest on networks that are slow, drop out, and deliver things out of order.

### Graceful degradation

When some feature fails or isn’t supported, the whole thing doesn’t collapse; it keeps working in a plainer form. You start from the full experience and build fallbacks beneath it.

**In the UI:** If the recommendations API (Application Programming Interface) is down, hide only the recommendations box and show the rest of the page normally. Without WebGL, fall back to a static image.

### Progressive enhancement

Start with a baseline (HTML) that works everywhere, then layer CSS and JS on top only where supported. The result resembles graceful degradation, but you build in the opposite direction.

**In the UI:** A <code>&lt;form&gt;</code> submits even without JS, and with JS it gains inline validation and autosave without a page navigation.

### Local-first software

The primary copy of the data lives on your device, and the server only helps devices sync. Offline operation, instant response, and data ownership come by default. Merging edits from several devices usually relies on CRDTs.

**In the UI:** An app that writes to a local DB first and syncs in the background. You can edit in airplane mode, and changes merge with your other devices once you’re connected. The term spread through Ink &amp; Switch’s 2019 essay.

### Offline-first

Design with “no network” as the default state, not an exception. Queue requests and send them when you’re back online. It also works for apps where the server is the source of truth, so its scope is narrower than local-first.

**In the UI:** A message sent on the subway stays “Pending” and goes out once you’re connected. A Service Worker caching screens is offline-first too.

### Idempotency

Sending the same request once or many times gives the same result, which makes retrying safe.

**In the UI:** Press the pay button twice, or retry after a timeout, and you’re still charged only once (an <code>Idempotency-Key</code> header). In HTTP, PUT and DELETE are defined as idempotent, and POST is not idempotent by default.

### Race condition

A bug where the outcome depends on the order in which tasks finish, that is, on timing. If a later request arrives first, the wrong screen stays.

**In the UI:** You type “ab” in a search box, and the results for “a” arrive late and overwrite the screen. Prevent it by comparing request IDs or canceling the earlier request with <code>AbortController</code>.

### Eventual consistency

A guarantee that replicas may briefly show different values, but once new writes stop they all converge to the same value.

**In the UI:** A like count differs for a moment between your screen and a friend’s, then catches up.

### FSM (Finite State Machine)

A model where a system has a finite set of states and only the events that lead from one state to another are allowed. It eliminates the “impossible states” that arise from combinations of booleans like <code>isLoading</code> and <code>isError</code>.

**In the UI:** An upload button moves only idle → uploading → success or error, and “Retry” can only be pressed in the error state. Libraries like XState help with this.

## HCI & cognition

Concepts about how people build a mental model of a UI, and how they slip up.

### Direct manipulation

Instead of typing commands or numbers, you grab and move things on screen directly and see the result immediately. The concept was named by Ben Shneiderman in 1983.

**In the UI:** Drag a crop box’s corner to resize it, or drag a calendar event block to change its time.

### Natural mapping

The layout of the controls resembles the layout of the results, so you can tell what moves what without any explanation. A signature concept from Don Norman’s <em>The Design of Everyday Things</em>.

**In the UI:** Stove knobs laid out like the burners. On a volume slider, pushing up makes it louder.

### Affordance (and signifier)

The possibilities for how a thing can be used. In UI, “affordance” usually refers to a cue that signals that possibility, which Norman calls a signifier.

**In the UI:** A button’s fill and border that look pressable, the grip dots (⠿) that say “draggable,” an underlined link.

### Gulf of execution

The distance between what you want to do and how to do it in the system. If you can’t tell where to click, this gulf is wide.

**In the UI:** You want to remove a photo’s background but don’t know where that feature is in the menu.

### Gulf of evaluation

How hard it is to tell what state the system is in now, or whether your action worked.

**In the UI:** You press Save, nothing indicates anything, and you can’t tell whether it saved.

### Mode error

A mistake that happens when the same action gives different results depending on the mode and the user misjudges which mode they’re in.

**In the UI:** Typing a password without noticing Caps Lock is on. Typing text thinking you’re in Vim’s insert mode and wrecking the document.

### Cognitive offloading

Hand the remembering and calculating to the screen and tools instead of the head. The UI shows what the user would otherwise have to memorize.

**In the UI:** Recent searches, a “Step 3 of 5” indicator, a password-rules list that checks off items as you type.

### Viscosity (Cognitive Dimensions of Notations)

How many other places you have to change to make one small change; resistance to change. A term from Thomas Green’s Cognitive Dimensions of Notations framework.

**In the UI:** To change one color you have to hunt down 200 hard-coded <code>#3B82F6</code>s. Semantic tokens lower the viscosity.

### Premature commitment (Cognitive Dimensions)

Being forced to make a decision before you have the information you need. Also a term from the Cognitive Dimensions framework.

**In the UI:** A creation flow that makes you pick a template, folder, and visibility before you’ve even written anything.

## Information architecture & navigation

How people find information, and how to design the path they take.

### Information scent

How well a link or label gives the feeling that “clicking this will get me what I’m looking for.” A core concept of information foraging theory.

**In the UI:** “See refund and exchange policy” has a much stronger scent than “Read more.”

### Information foraging theory

Describes how people seek information as animals forage for food, weighing the value gained against the cost. A theory laid out in the 1990s by Peter Pirolli and Stuart Card at Xerox PARC.

**In the UI:** On a search results page, when the scent weakens, people quickly move to another “patch” (a different site, a different query).

### Progressive disclosure

Show only what’s essential at first, and let people expand advanced features when they need them.

**In the UI:** A collapsed “Advanced settings” section. The first sign-up screen carries only the three core fields.

### Faceted navigation (faceted search)

Find things by combining several independent attributes (facets) such as color, size, and price, filtering as you go. The count next to each option tells you where to go.

**In the UI:** A filter panel on the left of a shop. Options that would give 0 results are dimmed.

### Semantic distance

How far the user’s words and thoughts are from the words and concepts the UI uses. The farther, the more it costs to translate in their head. A term Hutchins, Hollan, and Norman used in their 1985 analysis of direct manipulation.

**In the UI:** “Create a server” is closer to the user than “Instance provisioning.”

## Visual perception & attention

What the eye actually sees, and what it misses.

### Change blindness

A change that happens during a flicker or a break in gaze goes unnoticed, even if it’s fairly large.

**In the UI:** A page redraws in full and the cart quantity changes without anyone noticing. So show only the changed part with an animation or highlight.

### Inattentional blindness

If you’re focused on something else, you can completely fail to see an unexpected object right in front of you. Famous from Simons and Chabris’s 1999 “gorilla experiment.”

**In the UI:** While focused on a checkout form, you miss a warning in the banner at the top right. Put important messages where the eyes already are (right next to the input).

### Attentional capture

Motion, sudden appearance, and flicker grab attention regardless of intent. Because they’re so strong, use them only where truly needed.

**In the UI:** A toast slides in and catches the eye. An autoplaying ad, by contrast, interrupts reading.

### Salience effect (visual pop-out)

Whatever differs from its surroundings in color, size, or shape stands out instantly, and so tends to be judged more important.

**In the UI:** Of three pricing plans, only the “Recommended” one gets a black background. Only one warning is shown in red.

### Figure–ground

The Gestalt principle of perceiving what is in front (figure) and what is behind (ground). If the distinction is ambiguous, the hierarchy of the screen falls apart.

**In the UI:** A translucent scrim and shadow behind a modal push the background back and make the modal the figure. Rubin’s vase is the classic example.

### Visual weight

The bigger, higher in contrast, more saturated, and denser an element is, the “heavier” it becomes and the more it pulls the eye. Balance and hierarchy on screen are built from this weight.

**In the UI:** Primary button: solid black fill (heavy). Secondary: outline only (light). Third: a text link (lightest).

### Visual rhythm

Spacing, size, and elements repeat and vary regularly, which creates flow. The rule has to come first for the variation to read as emphasis.

**In the UI:** In a card list stacked on 8px multiples, only the gaps between sections are made larger.

### Perceptual uniformity

The property that spacing that is numerically equal also looks equal to the eye. HSL lacks it; OKLCH and CIELAB come close.

**In the UI:** Even at the same 50% HSL lightness, yellow looks bright and blue looks dark. That’s why you use OKLCH for data visualization and palettes.

## Ergonomics

Two laws that predict hand movement with a formula.

### Fitts's law

The time to reach a target grows as the distance grows and as the target gets smaller. Commonly written MT = a + b · log₂(D/W + 1), and the log term is called the index of difficulty, ID.

**In the UI:** Make the primary button big and keep frequent actions near the thumb. A target stuck to the screen edge, like the macOS menu bar, is effectively infinitely deep because the cursor can’t go past it.

### Steering law (Accot–Zhai)

The time to follow a narrow tunnel without leaving it is proportional to its length and inversely proportional to its width. For a uniform tunnel, T = a + b · (A/W). Laid out by Accot and Zhai in 1997.

**In the UI:** Why narrow, long cascading submenus are so annoying. Stray slightly out of the tunnel and the menu closes.

## Visual craft & typography

Details that fix things that are numerically right but look wrong to the eye.

### Optical alignment

When alignment that is correct by the numbers looks off to the eye, nudge it to suit the eye.

**In the UI:** Hang quotation marks outside the left margin (hanging punctuation). Let a round icon stick out slightly past the text line.

### Optical centering

When a shape’s visual center of mass differs from the geometric center of its box, shift it so it looks centered to the eye.

**In the UI:** Nudge the triangle inside a circular play button slightly to the right.

### Optical sizing

Even in the same typeface, the design differs: heavier strokes and looser spacing at small sizes, finer and tighter at large sizes. Variable fonts expose this through the <code>opsz</code> axis.

**In the UI:** Why Apple’s SF Pro was split into Text for small sizes and Display for large ones. In CSS, turn it on with <code>font-optical-sizing: auto</code>.

### Overshoot

Round letters like O and S, and pointed ones like A, are drawn slightly past the baseline and cap height. Otherwise they look small next to a flat H.

**In the UI:** Drawing circular icons a bit larger than square ones in an icon set follows the same principle.

### Baseline alignment

Align letters of different sizes on the baseline, the line the letters sit on, not on the middle of their boxes.

**In the UI:** Align the small “/mo” next to a large price like “$12” with <code>align-items: baseline</code>.

### Tabular figures (tabular numbers)

Make all digits the same width so positions don’t jiggle when values change and digits line up vertically. In CSS, turn it on with <code>font-variant-numeric: tabular-nums</code>.

**In the UI:** Timers, price tables, dashboard numbers.

### Kerning

Adjust the space between specific letter pairs such as AV, To, and LT so it looks even. Different from tracking (CSS <code>letter-spacing</code>), which changes all spacing at once.

**In the UI:** If the gap between A and V looks gaping in a large “AVATAR” headline, that’s a kerning problem.

## Accessibility & inclusive design

Making things usable by everyone, in any situation.

### Dynamic Type (dynamic font size)

The app follows the text size the user enlarged in system settings. Apple calls this Dynamic Type; on the web, <code>rem</code> units and the browser’s default font size play the same role.

**In the UI:** Enlarge the text and button labels wrap instead of being cut off, and the layout grows with them.

### Situational impairment

People without a disability still have temporarily limited abilities because of circumstances: carrying bags in one hand, under strong sunlight, in a noisy place, on a shaking bus.

**In the UI:** The spectrum example from Microsoft’s Inclusive Design: one arm (permanent), a broken arm (temporary), holding a baby (situational).

## AI interaction design

Design concepts for when people and AI share the work.

### Mixed-initiative interaction

An interaction where the person and the system (AI) take turns leading. The system can propose first, but the person can accept, ignore, or take over at any time. Eric Horvitz’s 1999 paper “Principles of Mixed-Initiative User Interfaces” is the standard reference.

**In the UI:** Accept a gray code-completion suggestion with Tab; just keep typing and it’s ignored.

### Adjustable autonomy

The user sets, step by step, how much the AI may handle on its own. There are levels such as only suggesting, asking before acting, and acting then reporting.

**In the UI:** A coding agent’s “Ask before editing files / Auto-approve” setting.

### Trust calibration

Make the user’s trust in the system match the system’s real capability. Both over-trust and under-trust are failures. The standard reference is Lee and See’s 2004 paper on automation.

**In the UI:** Show sources and a confidence level with AI answers, and say up front which areas it often gets wrong.

## Game feel

Game-dev terms from @poteto’s list. They apply just as well to the “feel” of app UI.

### Coyote time

For a very short time (usually around 0.1s) after running off the end of a platform, a jump is still accepted. The name comes from the Looney Tunes coyote, who hangs in mid-air past the cliff edge before falling.

**In the UI:** Removes the “I definitely pressed it, but I fell” injustice in platformer games. In UI terms: still accepting a click made while a menu’s closing animation is running.

### Hitstop (hit stop · hit pause)

Freeze the screen or the character for a few frames at the moment an attack lands. That brief pause creates the “weight” of the impact.

**In the UI:** The hit feel of fighting and action games. In apps, applied as a very brief pause and a scale punch at the moment of success.

### Impact frame

A treatment that inverts the screen for 1–2 frames at the moment of collision, or switches to a high-contrast silhouette or flash, to emphasize impact. Used in animation and games.

**In the UI:** The black-and-white inverted cut that appears in animation the instant a fist connects.

## Formal methods & logic

Distributed-systems and formal-verification terms from @poteto’s list. The vocabulary for “will this UI ever finish, and can it get tangled up?”

### Liveness

The property that “something good eventually happens.” A request that was sent eventually gets a response, and someone waiting eventually gets their turn. It pairs with safety, which says “nothing bad ever happens.”

**In the UI:** A spinner doesn’t spin forever; it eventually ends in success or failure. A timeout is the mechanism that guarantees liveness in a UI.

### Deadlock freedom

A guarantee that deadlock, where everyone waits on resources held by others and no one can progress, never occurs. Because it takes the form “never reach a bad state,” it is classified as a safety property.

**In the UI:** Two transactions stall, each waiting for the other’s lock. The usual fix is to always acquire locks in the same order.

### Linearizability

A strong consistency model in which concurrent operations must appear to have run one at a time, each at a single instant between its call and its response. Defined by Herlihy and Wing in 1990.

**In the UI:** Read from another tab right after seeing “Saved” and you are guaranteed to see the new value. With only eventual consistency, you might see the old one.

### Vacuously true

A statement like “every X is Y” is automatically true when there are no X at all, since there is no counterexample.

**In the UI:** <code>[].every(t =&gt; t.done)</code> is <code>true</code>. That causes the bug where a celebratory “All done!” screen appears with 0 tasks. Handle the empty state separately.

## Visual styles

From @ethan11O1’s list (Visual Styles). Names for the overall “vibe” of a screen. Know the name and you can ask for it precisely, from an AI or a designer.

### Bento grid

A layout that fits cards of different sizes into one grid with no gaps, like the compartments of a Japanese bento box. Size expresses hierarchy: big cards are the main point, small cards are supporting information.

**In the UI:** The feature section of a product page. The biggest cell holds the headline feature, and the rest hold smaller ones.

### Glassmorphism

A style that blurs whatever is behind a translucent surface so it looks like frosted glass. The background shows through softly, and a thin, bright border forms the glass edge.

**In the UI:** A card floating over a colorful background, a top bar with a blurred backdrop. Contrast tends to weaken, so text needs enough opacity behind it.

### Neumorphism (soft UI)

A style that gives a surface the same color as its background plus a light shadow and a dark shadow, so it looks softly raised or pressed in. The blurry edges make it weak on accessibility.

**In the UI:** A round button the same color as the background pops out, then sinks in when pressed. Its low contrast with the background can make it hard to tell where to press.

### Claymorphism

A plump, 3D, clay-like style. Built by layering a large corner radius, an outer shadow, an inner light shadow, and an inner dark shadow.

**In the UI:** A friendly onboarding screen with round, chunky icons, cards, and character illustrations.

### Neobrutalism

A deliberately raw style with thick black borders, hard unblurred shadows, and strong primary colors. It wins on crispness and personality instead of softness.

**In the UI:** A button with a thick border and a shadow dropped hard to the lower right. When pressed, the shadow shrinks as the button moves as if pushed in.

### Mesh gradient

A gradient where colors from several points blend smoothly. Unlike a linear gradient between two colors, color seems to bleed across the whole surface. On the web it’s usually faked by layering several radial gradients (radial-gradient).

**In the UI:** Landing-page backgrounds, profile-card backgrounds, the soft color wash of an app icon.

### Aurora gradient

A gradient where a few blurry blobs of color drift slowly and look like an aurora (northern lights). If mesh gradients are static, motion is the whole point of an aurora.

**In the UI:** Violet and teal light slowly rippling over a dark hero background. It should stop under a reduced-motion setting.

### Film grain (noise texture)

An effect that lays fine grain noise over the screen to give a rough, film-photo texture. A side benefit is that it hides the banding that appears in smooth gradients.

**In the UI:** A card covering a gradient background with 5–10% opacity noise. Too strong and the text starts to look dirty.

### Halftone

A print technique that renders light and dark with one ink by changing only the size of the dots. Large dots for dark areas, small dots for light ones. In digital design it gives a retro or comic feel.

**In the UI:** Shadows or gradients rendered in dots, newspaper-photo-style image treatment.

### Duotone

Renders an image’s brightness using values between just two colors. Dark areas get color A, light areas color B. It gives different photos a unified look.

**In the UI:** A hero image with text over a photo, or a team page whose photos are all treated to the same tone.

## Lighting & texture

From @ethan11O1’s list (Lighting & Texture). Vocabulary for adding light, shadow, and surface feel to a flat screen.

### Glow effect

An effect that looks like light bleeding out from an element’s edges. Made with a colored shadow (box-shadow) with a large blur, or with drop-shadow. Most effective on dark backgrounds.

**In the UI:** A focus ring in dark mode, a neon-style border on an active button.

### Inner shadow

A shadow cast on the inner edge of an element. The surface looks pressed in, so it signals “a field you type into” or “a pressed state.” It’s CSS <code>box-shadow: inset</code>.

**In the UI:** A text input, the groove (track) of a slider, a pressed toggle button.

### Layered shadows

Instead of one shadow, you stack several with different sizes and blurs. Real shadows are dark and tight near the contact point and lighter and wider farther away, so this looks far more natural.

**In the UI:** A card with values that roughly double at each step, like <code>box-shadow: 0 1px 1px, 0 2px 2px, 0 4px 4px, 0 8px 8px</code>.

### Ambient shadow

A wide, soft shadow caused by light coming from all around rather than from one direction. It’s usually layered together with a distinct “key light shadow.”

**In the UI:** Material Design’s approach is the classic case. As an element’s floating height goes up, both shadows get larger and lighter.

### Backdrop blur

An effect that blurs the content “behind” an element. Implemented with CSS <code>backdrop-filter: blur()</code>. Unlike <code>filter: blur()</code>, it blurs what’s behind the element, not the element itself.

**In the UI:** A top bar that shows content faintly blurred as you scroll, a bottom tab bar, the backdrop behind a modal.

### Spotlight effect

An effect that lights up or hides everything except the area around the cursor, as if lit by a flashlight. Information appears as much as the user explores.

**In the UI:** A dashboard where only the border near the cursor glows on a card grid, an intro section where only the area around the cursor is visible on a dark screen.

### Gradient border

A border painted with a gradient rather than a solid color. CSS <code>border-image</code> can’t be used with rounded corners, so it’s usually built by stacking two backgrounds (padding-box and border-box).

**In the UI:** A 1px border flowing from violet to blue on a rounded card, a highlighted border on an AI input box.

### Specular highlight

A small bright dot or streak where a light source reflects off a smooth surface like a mirror. With it, an object reads as glass, plastic, or metal.

**In the UI:** The white reflection dot on a round marble button, a streak of light on the top edge of a glass card.

### Chromatic aberration

The optical phenomenon where a lens bends each color (wavelength) slightly differently, so the red, green, and blue images look misaligned. In UI, you deliberately offset the RGB channels slightly for a cyber or glitch feel.

**In the UI:** Red/blue fringes on letters, color splitting at the screen edges at the moment of impact.

### Liquid glass

Unlike frosted glass that merely blurs the background, it’s a glass look that bends the content behind it like a lens (refraction) while light gathers at the edges. The name became widely known when Apple made it the design language of its 2025 operating systems.

**In the UI:** A surface where a button or tab bar shows the text behind it slightly magnified and distorted. Heavy to implement, and text contrast is hard to manage.

## Animation

From @ethan11O1’s list (Animation). Spring, overshoot, hitstop, and impact frame are already in earlier categories, so this one carries the remaining 8.

### Staggered animation

Instead of moving several elements at once, you move them one after another with small time offsets. The eye can follow the flow and register the elements one by one.

**In the UI:** List items appear from the top at 40–80ms intervals. If the delay is too long, you end up waiting for the last item.

### Easing

How an animation’s speed changes over time. Even for the same distance and time, it feels completely different whether it starts slow and speeds up (ease-in) or starts fast and slows to a stop (ease-out).

**In the UI:** A common rule of thumb is ease-out for elements entering the screen and ease-in for elements leaving. Constant speed (linear) feels mechanical.

### Fade in

An effect that fades something in gradually by raising opacity from 0 to 1. The simplest and safest way to make something appear.

**In the UI:** Keeps toasts, tooltips, and loaded images from suddenly “popping out.” Too slow and it makes the response feel late instead.

### Slide in

An entrance where an element slides in from a screen edge or a nearby position. It tells you where it came from, so it’s good to send it back to the same place when it disappears.

**In the UI:** A settings panel sliding in from the right, a toast rising from below, a notification banner dropping from the top.

### Scale animation

Makes something appear and disappear while growing or shrinking. Where it grows from (transform-origin) matters; growing from the button that was pressed shows where the element came from.

**In the UI:** A popover that grows open from below a menu button, a button that shrinks to 97% the moment you press it.

### Morphing

A transformation where one shape changes into another without a break. Built by gradually moving the coordinates of the points from the start shape to the end shape. It gives the continuity of the same element only changing shape.

**In the UI:** A play button turns into a pause button, a hamburger menu turns into an X icon.

### Shared element transition

A transition where the same element that exists on both screens (a thumbnail, a title, etc.) travels from one position to another during the screen change. A signature way of creating spatial continuity; on the web it can also be done with the View Transitions API.

**In the UI:** A thumbnail in a list grows into the large image on the detail screen. The rest of the content changes softly behind it.

### FLIP animation (First, Last, Invert, Play)

A technique that makes layout-change animations easy. Measure the first position (First) and the changed position (Last), use a transform to put it back at the first position (Invert), then play by releasing that transform (Play). Introduced under this name by Paul Lewis.

**In the UI:** When sorting a list or expanding a card, animate only transform instead of animating layout properties (top, width) directly.

## Mouse interactions

From @ethan11O1’s list (Mouse Interactions). Techniques that create a “living” feel on desktops where a cursor moves. Always keep in mind that touch devices have no hover.

### Magnetic button

An effect where a button gets pulled slightly toward the cursor as it approaches. It also makes the button visually larger and easier to press (Fitts’s law).

**In the UI:** The primary action button on a landing page. The movement should stay within a few px so the click position doesn’t become confusing. It has no effect on touch devices.

### 3D tilt (perspective tilt)

An effect where a card tilts with perspective depending on the cursor position. CSS <code>perspective</code> and <code>rotateX/rotateY</code> are driven by the cursor position.

**In the UI:** A product card or coupon card tilts slightly following the cursor, with the light reflection moving along.

### Hover reveal

A pattern where hidden content or actions appear when you hover. Hover exists only with a mouse, so if you put important information or actions only behind hover, touch and keyboard users can’t see them.

**In the UI:** A “Delete” button that appears when you hover over a card. It must also be visible with keyboard focus and on touch.

### Hover lift

On hover, a card lifts slightly and its shadow grows. It’s a signal that “this can be pressed,” and it adds depth.

**In the UI:** On hover, a card gets <code>translateY(-4px)</code> and a larger shadow. Apply the position change with transform, not layout.

### Cursor trail

An effect that leaves the path the cursor traveled as fading lines or dots. The speed and direction of the movement become visible.

**In the UI:** Brush strokes in a drawing tool, decoration on a creative portfolio site. It can get in the way of conveying information.

### Custom cursor

Uses a hand-built cursor instead of the default arrow. Usually you hide the cursor and draw an element that follows its position. If it lags behind, control becomes awkward, and it undermines touch and accessibility settings.

**In the UI:** A circular cursor that grows over links, a cursor that becomes the word “Drag” over a draggable area.

### Image magnifier (local zoom)

Instead of enlarging the whole image, it magnifies only the part around the cursor. You can see detail while keeping the overall context.

**In the UI:** A magnifier for checking the grain of a material on a shop’s product photo.

### Ripple effect

Feedback where a circle spreads like a ripple from the point you pressed. A signature Material Design effect that confirms “my input landed right there.”

**In the UI:** Press a button and a translucent circle grows from the spot you pressed, then fades.

### Particle trail

Small particles are continually spawned along the cursor, spread, fall, and fade. If a cursor trail is one line, particles are many objects, each with its own speed and lifetime.

**In the UI:** A cursor scattering stardust, confetti that bursts on click. Cap the particle count for performance.

### Cursor-following gradient

An effect where the center of a gradient follows the cursor position. It gives an element dynamic lighting, as if light were shining on it. Built by feeding the cursor coordinates into CSS variables <code>--x</code> and <code>--y</code>.

**In the UI:** A highlight that glows brightly only under the cursor as it passes over a button or card.

## Scrolling

From @ethan11O1’s list (Scrolling). Scroll snap is already covered, so this one carries the remaining 9.

### Parallax scrolling

A scroll effect that gives depth by moving the background and foreground at different speeds. Distant things move slowly, near things move fast. Overdo it and it can cause motion sickness.

**In the UI:** A hero area where the background image rises slowly on scroll while the headline rises at normal speed.

### Scroll reveal

An animation that plays when an element enters the screen. Usually detected with the Intersection Observer API (a browser feature that tells you whether an element is visible). The content must not stay hidden if JS fails.

**In the UI:** Scroll down and section cards rise in from below.

### Scroll-driven animation

Scroll position, not time, sets the animation’s progress. Scroll up and it plays in reverse. In modern browsers it’s done without JS using CSS <code>animation-timeline: scroll()</code>.

**In the UI:** A logo shrinks as you scroll, an illustration rotates.

### Sticky scroll (position: sticky)

During part of a scroll, an element sticks to the screen and follows along. Implemented with CSS <code>position: sticky</code>. Once it leaves its parent’s area, it gets pushed up with it.

**In the UI:** In a contact list, a section heading like “A” or “B” stays pinned at the top until the next heading pushes it away.

### Horizontal scroll

Content that continues horizontally. On a screen where vertical scrolling is the default it’s hard to discover, so give a cue by showing part of the next card, or with arrows or a scrollbar.

**In the UI:** A row of movie posters, the App Store’s horizontal card rows. A card peeking in at the edge means there’s more.

### Scroll progress indicator

Shows how much of the current document you’ve read with a bar or ring. On a long piece it tells you “about where you are,” which narrows the gulf of evaluation.

**In the UI:** A thin progress bar pinned to the top of a blog post.

### Scroll scrubbing

Controlling the playback position of a video or animation with scrolling (scrubbing is rubbing along the timeline by hand). The scroll position is the playback time.

**In the UI:** A frame sequence on a product page where the product rotates or comes apart as you scroll.

### Scrollytelling

A blend of scroll and storytelling. As the text scrolls in steps, the graphic pinned beside it changes to match each step and leads the story.

**In the UI:** In an investigative or data story, the highlighted point on a map or chart changes each time the paragraph moves on.

### Infinite scroll

Reaching the bottom automatically loads the next items, so the list goes on endlessly. Convenient for browsing, but you can’t reach the footer, it’s easy to lose your place, and it’s hard to find a target spot.

**In the UI:** Social feeds. For purposeful searching, a “Load more” button or page numbers work better. Restoring position after going back is a must.

## Typography effects

From @ethan11O1’s list (Typography). Effects that move or process letters. Use them only as far as they don’t get in the way of reading.

### Kinetic typography

Typography where the letters themselves move to convey meaning. Size, position, and weight change over time to express emotion and rhythm.

**In the UI:** A hero headline whose letters ripple like a wave, or words that appear at the pace of speech.

### Typewriter effect

Letters appear one at a time as if being typed. Slower than reading speed is frustrating, and for screen readers you must provide the full sentence separately so they don’t read the intermediate states.

**In the UI:** An AI chat answer building up one token at a time, an intro line that gets typed and then a blinking cursor.

### Text scramble

An effect where letters are shuffled into random characters and then settle one by one into the right letter. It looks like a hacking screen or a decoding sequence.

**In the UI:** On hover over a button, the letters scramble and then resolve again. Only suits short labels.

### Gradient text

Fills letters with a gradient. In CSS you lay a gradient on the background and clip it to the letter shapes with <code>background-clip: text</code>. Contrast is safe only in large headings.

**In the UI:** Emphasizing some words of a hero headline with a violet-to-pink gradient.

### Text reveal (masked reveal)

Letters are pushed up from behind a mask, or revealed as the mask lifts. Compared with a plain fade, it adds direction and a line-by-line structure.

**In the UI:** Each line of a headline rises from below inside its own line height.

### Text marquee

A horizontal band where text flows continuously in one direction and loops back to the start. Moving text is hard to read and steals attention, so let users control the speed and pausing.

**In the UI:** A strip of partner logos, an announcement strip. It pauses on hover or focus and stops under reduced motion.

### Count-up animation

A presentation where a number counts up from 0 to a target value. Use tabular digits so the width doesn’t jiggle as it counts, and ease out so it slows toward the end.

**In the UI:** A dashboard’s “12,480 users” counts up as it enters the screen.

### Variable font animation

A variable font is a typeface whose axes, such as weight (wght) and width (wdth), can be adjusted continuously. Animate those values over time or with the cursor and the letter shapes change smoothly.

**In the UI:** A menu whose letter weight rises smoothly from 400 to 800 on hover.

### Text stroke (outlined text)

Letters drawn as an outline only, with no fill. In CSS, use <code>-webkit-text-stroke</code>. It’s hard to read at thin weights or small sizes, so it’s safest only in large headings.

**In the UI:** A large hollow-letter decoration placed over a background. Layering fill and outline makes the letter edges thicker.

### Glitch effect

An effect that slices letters or an image into pieces, misaligns them, and splits the colors, as if a digital signal were corrupted. Used on error screens or for a cyber mood. Repeated flashing carries a photosensitive-seizure risk, so be careful.

**In the UI:** The title on a 404 page tears for a moment, then snaps back.

## Layout

From @ethan11O1’s list (Layout). Names for patterns that divide up the screen.

### Masonry layout

A layout that stacks cards of varying height across several columns with no gaps. The name comes from a mason laying bricks. Putting each card into the shortest column is the common method.

**In the UI:** Image boards and photo collections. The reading order scatters by column, so it doesn’t suit lists where order matters.

### Split screen

Divides the screen in two to show different content side by side. Suits pairs such as comparisons, choices, or an editor and its preview. Stacks vertically on narrow screens.

**In the UI:** Code on the left and the result on the right. One side of a login screen is the form, the other side an image.

### Asymmetric layout

A composition that deliberately shifts the weight to one side instead of matching left and right. White space and size contrast create tension and a flow for the eye, but the visual balance still has to hold.

**In the UI:** A large headline with lots of white space on the left, and a small image at the bottom right.

### Hero section

The very top of the page, the area you see first without scrolling. It must say what it is (headline), why it’s good (subline), what to do (CTA, Call To Action button), and what it looks like (visual), all at once.

**In the UI:** A service’s first screen: a large headline, a one-line description, a “Get started” button, and a product screenshot.

### Sticky navigation

Navigation that stays on screen as you scroll. Convenient because you can always move, but it takes up screen space, and when you jump to an in-page link the target can be hidden under the bar.

**In the UI:** The top bar of a docs site. Use <code>scroll-padding-top</code> to offset the anchor position by the bar’s height.

### Responsive grid

A grid whose column count changes automatically to fit the screen (container) width. In CSS Grid, write <code>repeat(auto-fit, minmax(160px, 1fr))</code> and you don’t need media queries.

**In the UI:** A card list that collapses to 4 columns on desktop, 3 on tablet, and 1 on phone.

### FAB (Floating Action Button)

A round primary-action button floating over the content. It keeps the single most important action on the screen (create new) always within reach. It needs spacing so it doesn’t cover content at the bottom.

**In the UI:** “Compose” in a mail app, “My location” in a map app. Some shrink or hide as you scroll down.

### Bottom sheet

A panel that rises from the bottom of the screen. It can be operated in the thumb’s reach, and you drag it to change height (peek, half, full) or pull it down to close it.

**In the UI:** Place details in a map app, a share sheet. The non-modal kind can be used together with the screen behind it.

### Drawer (side panel)

A panel that slides out from the side of the screen. It hides primary navigation or settings until needed. Either it overlays the content (overlay) or pushes the content aside (push).

**In the UI:** A mobile hamburger menu, a right-hand panel showing details. The overlay kind needs a scrim, Esc to close, and focus management.

### Lightbox

A screen that shows an enlarged image or video over a dark backdrop when you tap a thumbnail. To be usable it needs close, previous/next, keyboard control, and focus return.

**In the UI:** Tap a photo in a gallery to view it large, page through with the left and right arrow keys, close with Esc.

## UX patterns

From @ethan11O1’s list (UX Patterns). Drag and drop, progressive disclosure, rubber band, coyote time, optimistic UI, and perceived latency are already covered, so this one carries the remaining 7.

### Command palette

Find and run any command in the app from a single search box opened by a shortcut. You don’t have to memorize where menus are; type part of the name. It gives experts speed and beginners discoverability at once.

**In the UI:** Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> and type “dark” to change the theme.

### Autocomplete

Suggests possible values in a list as you type. It reduces typing and typos. You must be able to navigate and select from the list with the keyboard, and assistive technology needs to be told about the combobox role (ARIA, Accessible Rich Internet Applications).

**In the UI:** Type “S” in an address search and “Seoul” and “Seogwipo” appear; choose with ↓ and Enter.

### Debounce

When events keep arriving, run once only when things have been quiet for a set time after the last event. Running at fixed intervals instead is throttle.

**In the UI:** Instead of sending a server request for every letter typed in a search box, send one only 300ms after typing stops.

### Inline editing

Instead of navigating to a separate edit screen, you click a value and fix it right where it is. Enter to save and Esc to cancel feel natural.

**In the UI:** Click a table cell or a project title and it turns into an input.

### Undo pattern

Instead of blocking a risky action with an “Are you sure?” dialog, run it right away and give a chance to undo. Confirmation dialogs get dismissed out of habit, but undo actually fixes mistakes.

**In the UI:** Archive an email and “Archived · Undo” appears at the bottom for a few seconds.

### Long press

Holding a button down for a set time triggers a different action. Because it’s a hidden action, it’s hard to discover, so it needs a progress indicator and an alternative (such as a menu button).

**In the UI:** Long-press a photo for a preview; a dangerous action like “Delete” that only runs after you hold it for 1 second.

### Swipe actions

Swipe a list row sideways and shortcut actions like delete and archive appear. It’s fast but an invisible gesture, so offer the same actions via keyboard and buttons too.

**In the UI:** In a mail list, swipe right to archive and left to delete. Swiping all the way sometimes runs it immediately.

## Credits

The term lists come from these posts on X:

- [@JaceSpidoodle](https://x.com/JaceSpidoodle/status/2129396769113112592): Chinese term list
- [lauren (@poteto)](https://x.com/poteto/status/2128224903812006072): "learn new words" list
- [@ethan11O1](https://x.com/ethan11o1/status/2130059780110631015): "85 Vibe Coding terms"

## License

[MIT](LICENSE) © 2026 jassonbla

---

Generated by [`scripts/gen-readme.py`](scripts/gen-readme.py) from the site's English data (`src/v3/gen/`). Edit the data and rerun `python3 scripts/gen-readme.py` to keep this README in sync.
