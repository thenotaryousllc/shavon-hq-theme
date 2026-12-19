// An ethereal flower garden: roses, gerbera daisies and lilies in the corners, light rays,
// floating glow orbs, drifting petals, baby's breath and a butterfly. At night: a moonlit berry sky.
export const GARDEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0.4" y2="1"><stop class="s1" offset="0"/><stop class="s2" offset="0.4"/><stop class="s3" offset="0.75"/><stop class="s4" offset="1"/></linearGradient>
<radialGradient id="glowA" cx="0.5" cy="0.5" r="0.5"><stop class="ga" offset="0" stop-opacity="0.8"/><stop class="ga" offset="1" stop-opacity="0"/></radialGradient>
<radialGradient id="glowB" cx="0.5" cy="0.5" r="0.5"><stop class="gb" offset="0" stop-opacity="0.7"/><stop class="gb" offset="1" stop-opacity="0"/></radialGradient>
<radialGradient id="glowC" cx="0.5" cy="0.5" r="0.5"><stop class="gc" offset="0" stop-opacity="0.75"/><stop class="gc" offset="1" stop-opacity="0"/></radialGradient>
<radialGradient id="orbg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.8"/><stop offset="0.6" stop-color="#ffe0ee" stop-opacity="0.35"/><stop offset="1" stop-color="#ffe6f0" stop-opacity="0"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop class="rc" offset="0" stop-opacity="0.45"/><stop class="rc" offset="1" stop-opacity="0"/></linearGradient>
<linearGradient id="wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="1" stop-color="#e9c6f5" stop-opacity="0.7"/></linearGradient>
<radialGradient id="roseAg0" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="64"><stop offset="0" stop-color="#c2416f"/><stop offset="0" stop-color="#ef86aa"/><stop offset="1" stop-color="#ffd5e4"/></radialGradient>
<radialGradient id="roseAg1" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="50"><stop offset="0" stop-color="#c2416f"/><stop offset="0" stop-color="#ef86aa"/><stop offset="1" stop-color="#ffd5e4"/></radialGradient>
<radialGradient id="roseAg2" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="38"><stop offset="0" stop-color="#c2416f"/><stop offset="0" stop-color="#ef86aa"/><stop offset="1" stop-color="#ffd5e4"/></radialGradient>
<radialGradient id="roseAg3" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="27"><stop offset="0" stop-color="#c2416f"/><stop offset="1" stop-color="#ef86aa"/><stop offset="1" stop-color="#ef86aa"/></radialGradient>
<radialGradient id="roseAg4" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="18"><stop offset="0" stop-color="#c2416f"/><stop offset="1" stop-color="#ef86aa"/><stop offset="1" stop-color="#ef86aa"/></radialGradient>
<radialGradient id="roseBg0" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="64"><stop offset="0" stop-color="#e0745f"/><stop offset="0" stop-color="#f6a99a"/><stop offset="1" stop-color="#ffe1d6"/></radialGradient>
<radialGradient id="roseBg1" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="50"><stop offset="0" stop-color="#e0745f"/><stop offset="0" stop-color="#f6a99a"/><stop offset="1" stop-color="#ffe1d6"/></radialGradient>
<radialGradient id="roseBg2" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="38"><stop offset="0" stop-color="#e0745f"/><stop offset="0" stop-color="#f6a99a"/><stop offset="1" stop-color="#ffe1d6"/></radialGradient>
<radialGradient id="roseBg3" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="27"><stop offset="0" stop-color="#e0745f"/><stop offset="1" stop-color="#f6a99a"/><stop offset="1" stop-color="#f6a99a"/></radialGradient>
<radialGradient id="roseBg4" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="18"><stop offset="0" stop-color="#e0745f"/><stop offset="1" stop-color="#f6a99a"/><stop offset="1" stop-color="#f6a99a"/></radialGradient>
<radialGradient id="roseCg0" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="64"><stop offset="0" stop-color="#b0539b"/><stop offset="0" stop-color="#d9a0d8"/><stop offset="1" stop-color="#f6e2fb"/></radialGradient>
<radialGradient id="roseCg1" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="50"><stop offset="0" stop-color="#b0539b"/><stop offset="0" stop-color="#d9a0d8"/><stop offset="1" stop-color="#f6e2fb"/></radialGradient>
<radialGradient id="roseCg2" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="38"><stop offset="0" stop-color="#b0539b"/><stop offset="0" stop-color="#d9a0d8"/><stop offset="1" stop-color="#f6e2fb"/></radialGradient>
<radialGradient id="roseCg3" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="27"><stop offset="0" stop-color="#b0539b"/><stop offset="1" stop-color="#d9a0d8"/><stop offset="1" stop-color="#d9a0d8"/></radialGradient>
<radialGradient id="roseCg4" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="18"><stop offset="0" stop-color="#b0539b"/><stop offset="1" stop-color="#d9a0d8"/><stop offset="1" stop-color="#d9a0d8"/></radialGradient>
<radialGradient id="gerbAg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="56"><stop offset="0.15" stop-color="#d9365f"/><stop offset="0.5" stop-color="#f56d8f"/><stop offset="1" stop-color="#ffbccc"/></radialGradient>
<radialGradient id="gerbBg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="56"><stop offset="0.15" stop-color="#ef6a3a"/><stop offset="0.5" stop-color="#ff9b73"/><stop offset="1" stop-color="#ffd2b8"/></radialGradient>
<linearGradient id="lilyAg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f3a6c4"/><stop offset="0.45" stop-color="#fde3ee"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
<linearGradient id="leafg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9d8b4"/><stop offset="1" stop-color="#7fae86"/></linearGradient>
<g id="roseA"><ellipse cx="4" cy="8" rx="66" ry="60" fill="#c2416f" opacity="0.18"/>
<path d="M-23 -8 C-46 -33 -33 -61 4 -60 C42 -55 50 -26 23 -4 Q2 -22 -23 -8 Z" fill="#c2416f" opacity="0.28" transform="translate(0 3)"/>
<path d="M-23 -8 C-46 -33 -33 -61 4 -60 C42 -55 50 -26 23 -4 Q2 -22 -23 -8 Z" fill="url(#roseAg0)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 -22 C19 -50 50 -48 60 -15 C67 20 40 36 11 19 Q22 -5 1 -22 Z" fill="#c2416f" opacity="0.28" transform="translate(-3 1)"/>
<path d="M1 -22 C19 -50 50 -48 60 -15 C67 20 40 36 11 19 Q22 -5 1 -22 Z" fill="url(#roseAg0)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M22 0 C52 16 50 46 17 58 C-17 66 -35 41 -19 12 Q6 21 22 0 Z" fill="#c2416f" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M22 0 C52 16 50 46 17 58 C-17 66 -35 41 -19 12 Q6 21 22 0 Z" fill="url(#roseAg0)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M11 22 C7 59 -25 72 -52 45 C-75 15 -57 -15 -20 -14 Q-18 16 11 22 Z" fill="#c2416f" opacity="0.28" transform="translate(2 -2)"/>
<path d="M11 22 C7 59 -25 72 -52 45 C-75 15 -57 -15 -20 -14 Q-18 16 11 22 Z" fill="url(#roseAg0)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-18 13 C-51 17 -69 -9 -49 -38 C-27 -65 3 -54 8 -21 Q-18 -14 -18 13 Z" fill="#c2416f" opacity="0.28" transform="translate(2 2)"/>
<path d="M-18 13 C-51 17 -69 -9 -49 -38 C-27 -65 3 -54 8 -21 Q-18 -14 -18 13 Z" fill="url(#roseAg0)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-11 -13 C-13 -41 7 -58 30 -45 C51 -29 43 -3 16 5 Q11 -16 -11 -13 Z" fill="#c2416f" opacity="0.28" transform="translate(-2 2)"/>
<path d="M-11 -13 C-13 -41 7 -58 30 -45 C51 -29 43 -3 16 5 Q11 -16 -11 -13 Z" fill="url(#roseAg1)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M5 -16 C25 -34 47 -26 48 1 C46 28 23 35 5 16 Q18 0 5 -16 Z" fill="#c2416f" opacity="0.28" transform="translate(-3 0)"/>
<path d="M5 -16 C25 -34 47 -26 48 1 C46 28 23 35 5 16 Q18 0 5 -16 Z" fill="url(#roseAg1)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M17 2 C39 18 36 44 9 50 C-18 54 -29 31 -15 8 Q3 18 17 2 Z" fill="#c2416f" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M17 2 C39 18 36 44 9 50 C-18 54 -29 31 -15 8 Q3 18 17 2 Z" fill="url(#roseAg1)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 16 C3 43 -21 52 -39 31 C-55 8 -41 -13 -14 -10 Q-14 11 7 16 Z" fill="#c2416f" opacity="0.28" transform="translate(2 -2)"/>
<path d="M7 16 C3 43 -21 52 -39 31 C-55 8 -41 -13 -14 -10 Q-14 11 7 16 Z" fill="url(#roseAg1)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-16 9 C-46 8 -58 -16 -38 -38 C-16 -58 8 -46 9 -16 Q-14 -14 -16 9 Z" fill="#c2416f" opacity="0.28" transform="translate(2 2)"/>
<path d="M-16 9 C-46 8 -58 -16 -38 -38 C-16 -58 8 -46 9 -16 Q-14 -14 -16 9 Z" fill="url(#roseAg1)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -11 C-7 -31 9 -42 25 -30 C40 -17 32 1 12 5 Q9 -11 -7 -11 Z" fill="#c2416f" opacity="0.28" transform="translate(-2 2)"/>
<path d="M-7 -11 C-7 -31 9 -42 25 -30 C40 -17 32 1 12 5 Q9 -11 -7 -11 Z" fill="url(#roseAg2)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M10 -11 C32 -18 46 -4 36 18 C23 39 3 36 -3 15 Q13 7 10 -11 Z" fill="#c2416f" opacity="0.28" transform="translate(-3 -1)"/>
<path d="M10 -11 C32 -18 46 -4 36 18 C23 39 3 36 -3 15 Q13 7 10 -11 Z" fill="url(#roseAg2)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M13 6 C25 22 17 39 -5 37 C-26 34 -30 15 -14 2 Q-2 14 13 6 Z" fill="#c2416f" opacity="0.28" transform="translate(0 -3)"/>
<path d="M13 6 C25 22 17 39 -5 37 C-26 34 -30 15 -14 2 Q-2 14 13 6 Z" fill="url(#roseAg2)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M2 13 C-7 31 -26 34 -36 17 C-43 -2 -28 -15 -9 -9 Q-13 6 2 13 Z" fill="#c2416f" opacity="0.28" transform="translate(3 -1)"/>
<path d="M2 13 C-7 31 -26 34 -36 17 C-43 -2 -28 -15 -9 -9 Q-13 6 2 13 Z" fill="url(#roseAg2)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-12 6 C-32 5 -39 -11 -25 -26 C-10 -40 6 -31 6 -12 Q-9 -10 -12 6 Z" fill="#c2416f" opacity="0.28" transform="translate(2 2)"/>
<path d="M-12 6 C-32 5 -39 -11 -25 -26 C-10 -40 6 -31 6 -12 Q-9 -10 -12 6 Z" fill="url(#roseAg2)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -6 C-13 -19 -5 -28 9 -23 C23 -17 22 -5 10 1 Q3 -9 -7 -6 Z" fill="#c2416f" opacity="0.28" transform="translate(-1 3)"/>
<path d="M-7 -6 C-13 -19 -5 -28 9 -23 C23 -17 22 -5 10 1 Q3 -9 -7 -6 Z" fill="url(#roseAg3)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -7 C19 -12 29 -3 25 10 C18 23 5 22 -1 9 Q9 4 6 -7 Z" fill="#c2416f" opacity="0.28" transform="translate(-3 -1)"/>
<path d="M6 -7 C19 -12 29 -3 25 10 C18 23 5 22 -1 9 Q9 4 6 -7 Z" fill="url(#roseAg3)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M5 8 C6 23 -5 30 -17 22 C-28 12 -23 -1 -9 -3 Q-6 8 5 8 Z" fill="#c2416f" opacity="0.28" transform="translate(2 -2)"/>
<path d="M5 8 C6 23 -5 30 -17 22 C-28 12 -23 -1 -9 -3 Q-6 8 5 8 Z" fill="url(#roseAg3)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 7 C-21 12 -30 3 -24 -11 C-17 -25 -3 -24 1 -10 Q-9 -4 -7 7 Z" fill="#c2416f" opacity="0.28" transform="translate(3 1)"/>
<path d="M-7 7 C-21 12 -30 3 -24 -11 C-17 -25 -3 -24 1 -10 Q-9 -4 -7 7 Z" fill="url(#roseAg3)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-5 -4 C-9 -14 -3 -22 7 -18 C17 -14 16 -4 7 1 Q3 -7 -5 -4 Z" fill="#c2416f" opacity="0.28" transform="translate(-1 3)"/>
<path d="M-5 -4 C-9 -14 -3 -22 7 -18 C17 -14 16 -4 7 1 Q3 -7 -5 -4 Z" fill="url(#roseAg4)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -3 C15 -3 19 5 12 12 C5 18 -3 15 -3 6 Q5 4 6 -3 Z" fill="#c2416f" opacity="0.28" transform="translate(-2 -2)"/>
<path d="M6 -3 C15 -3 19 5 12 12 C5 18 -3 15 -3 6 Q5 4 6 -3 Z" fill="url(#roseAg4)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M0 7 C-4 17 -12 16 -17 6 C-20 -5 -13 -11 -4 -6 Q-6 2 0 7 Z" fill="#c2416f" opacity="0.28" transform="translate(3 -1)"/>
<path d="M0 7 C-4 17 -12 16 -17 6 C-20 -5 -13 -11 -4 -6 Q-6 2 0 7 Z" fill="url(#roseAg4)" stroke="#fff2f7" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-9 2 C-12 -8 -2 -14 6 -10 C12 -6 10 4 2 6 C-4 8 -8 2 -4 -3 C-1 -6 4 -4 3 0" fill="none" stroke="#c2416f" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<path d="M-12 4 C-10 12 6 14 12 4" fill="none" stroke="#fff2f7" stroke-width="1.4" opacity="0.6"/>
</g>
<g id="roseB"><ellipse cx="4" cy="8" rx="66" ry="60" fill="#e0745f" opacity="0.18"/>
<path d="M-22 -7 C-45 -35 -34 -68 2 -69 C38 -66 47 -32 22 -5 Q1 -24 -22 -7 Z" fill="#e0745f" opacity="0.28" transform="translate(0 3)"/>
<path d="M-22 -7 C-45 -35 -34 -68 2 -69 C38 -66 47 -32 22 -5 Q1 -24 -22 -7 Z" fill="url(#roseBg0)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 -20 C21 -47 54 -46 63 -15 C69 16 40 32 10 18 Q22 -5 1 -20 Z" fill="#e0745f" opacity="0.28" transform="translate(-3 1)"/>
<path d="M1 -20 C21 -47 54 -46 63 -15 C69 16 40 32 10 18 Q22 -5 1 -20 Z" fill="url(#roseBg0)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M24 -4 C59 11 63 46 28 64 C-8 77 -31 51 -19 15 Q10 22 24 -4 Z" fill="#e0745f" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M24 -4 C59 11 63 46 28 64 C-8 77 -31 51 -19 15 Q10 22 24 -4 Z" fill="url(#roseBg0)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 20 C4 54 -26 65 -49 39 C-69 10 -51 -16 -18 -13 Q-17 14 8 20 Z" fill="#e0745f" opacity="0.28" transform="translate(2 -2)"/>
<path d="M8 20 C4 54 -26 65 -49 39 C-69 10 -51 -16 -18 -13 Q-17 14 8 20 Z" fill="url(#roseBg0)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-14 18 C-48 30 -74 8 -62 -26 C-47 -58 -12 -55 3 -23 Q-22 -9 -14 18 Z" fill="#e0745f" opacity="0.28" transform="translate(3 1)"/>
<path d="M-14 18 C-48 30 -74 8 -62 -26 C-47 -58 -12 -55 3 -23 Q-22 -9 -14 18 Z" fill="url(#roseBg0)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -18 C-5 -45 19 -53 38 -29 C56 -4 43 16 15 12 Q14 -11 -7 -18 Z" fill="#e0745f" opacity="0.28" transform="translate(-2 2)"/>
<path d="M-7 -18 C-5 -45 19 -53 38 -29 C56 -4 43 16 15 12 Q14 -11 -7 -18 Z" fill="url(#roseBg1)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M17 -9 C46 -7 57 18 36 40 C12 59 -12 45 -11 16 Q13 14 17 -9 Z" fill="#e0745f" opacity="0.28" transform="translate(-2 -2)"/>
<path d="M17 -9 C46 -7 57 18 36 40 C12 59 -12 45 -11 16 Q13 14 17 -9 Z" fill="url(#roseBg1)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M12 12 C19 38 1 58 -24 47 C-47 33 -42 8 -17 -3 Q-8 17 12 12 Z" fill="#e0745f" opacity="0.28" transform="translate(1 -3)"/>
<path d="M12 12 C19 38 1 58 -24 47 C-47 33 -42 8 -17 -3 Q-8 17 12 12 Z" fill="url(#roseBg1)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 15 C-26 32 -49 23 -49 -2 C-47 -28 -23 -34 -4 -16 Q-18 -1 -6 15 Z" fill="#e0745f" opacity="0.28" transform="translate(3 0)"/>
<path d="M-6 15 C-26 32 -49 23 -49 -2 C-47 -28 -23 -34 -4 -16 Q-18 -1 -6 15 Z" fill="url(#roseBg1)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-17 3 C-41 -7 -45 -31 -21 -44 C4 -54 21 -37 13 -12 Q-8 -16 -17 3 Z" fill="#e0745f" opacity="0.28" transform="translate(1 3)"/>
<path d="M-17 3 C-41 -7 -45 -31 -21 -44 C4 -54 21 -37 13 -12 Q-8 -16 -17 3 Z" fill="url(#roseBg1)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 -15 C0 -36 19 -40 33 -19 C44 2 32 17 11 11 Q12 -7 -4 -15 Z" fill="#e0745f" opacity="0.28" transform="translate(-3 2)"/>
<path d="M-4 -15 C0 -36 19 -40 33 -19 C44 2 32 17 11 11 Q12 -7 -4 -15 Z" fill="url(#roseBg2)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M12 -7 C33 -7 44 11 31 28 C15 43 -3 34 -6 12 Q11 10 12 -7 Z" fill="#e0745f" opacity="0.28" transform="translate(-2 -2)"/>
<path d="M12 -7 C33 -7 44 11 31 28 C15 43 -3 34 -6 12 Q11 10 12 -7 Z" fill="url(#roseBg2)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M12 6 C24 22 16 38 -5 36 C-26 32 -29 14 -13 2 Q-2 13 12 6 Z" fill="#e0745f" opacity="0.28" transform="translate(0 -3)"/>
<path d="M12 6 C24 22 16 38 -5 36 C-26 32 -29 14 -13 2 Q-2 13 12 6 Z" fill="url(#roseBg2)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-1 15 C-13 34 -33 31 -39 7 C-42 -17 -24 -27 -7 -14 Q-14 3 -1 15 Z" fill="#e0745f" opacity="0.28" transform="translate(3 -1)"/>
<path d="M-1 15 C-13 34 -33 31 -39 7 C-42 -17 -24 -27 -7 -14 Q-14 3 -1 15 Z" fill="url(#roseBg2)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-15 0 C-33 -11 -32 -30 -10 -37 C13 -42 23 -26 13 -8 Q-4 -13 -15 0 Z" fill="#e0745f" opacity="0.28" transform="translate(1 3)"/>
<path d="M-15 0 C-33 -11 -32 -30 -10 -37 C13 -42 23 -26 13 -8 Q-4 -13 -15 0 Z" fill="url(#roseBg2)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-2 -11 C2 -26 16 -28 25 -13 C32 3 22 14 7 8 Q9 -5 -2 -11 Z" fill="#e0745f" opacity="0.28" transform="translate(-3 1)"/>
<path d="M-2 -11 C2 -26 16 -28 25 -13 C32 3 22 14 7 8 Q9 -5 -2 -11 Z" fill="url(#roseBg3)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M10 1 C23 9 21 24 6 28 C-10 30 -17 18 -9 5 Q2 10 10 1 Z" fill="#e0745f" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M10 1 C23 9 21 24 6 28 C-10 30 -17 18 -9 5 Q2 10 10 1 Z" fill="url(#roseBg3)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 10 C-5 24 -19 26 -26 12 C-32 -2 -21 -12 -7 -7 Q-9 4 1 10 Z" fill="#e0745f" opacity="0.28" transform="translate(3 -1)"/>
<path d="M1 10 C-5 24 -19 26 -26 12 C-32 -2 -21 -12 -7 -7 Q-9 4 1 10 Z" fill="url(#roseBg3)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-10 -1 C-23 -10 -21 -25 -6 -29 C9 -31 17 -18 9 -5 Q-2 -10 -10 -1 Z" fill="#e0745f" opacity="0.28" transform="translate(1 3)"/>
<path d="M-10 -1 C-23 -10 -21 -25 -6 -29 C9 -31 17 -18 9 -5 Q-2 -10 -10 -1 Z" fill="url(#roseBg3)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-2 -6 C1 -16 10 -18 16 -10 C21 -2 15 6 5 4 Q6 -4 -2 -6 Z" fill="#e0745f" opacity="0.28" transform="translate(-3 2)"/>
<path d="M-2 -6 C1 -16 10 -18 16 -10 C21 -2 15 6 5 4 Q6 -4 -2 -6 Z" fill="url(#roseBg4)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 0 C17 3 17 12 6 16 C-5 20 -11 13 -6 4 Q2 6 7 0 Z" fill="#e0745f" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M7 0 C17 3 17 12 6 16 C-5 20 -11 13 -6 4 Q2 6 7 0 Z" fill="url(#roseBg4)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-5 6 C-14 10 -20 4 -16 -7 C-10 -17 -2 -17 1 -7 Q-6 -3 -5 6 Z" fill="#e0745f" opacity="0.28" transform="translate(3 1)"/>
<path d="M-5 6 C-14 10 -20 4 -16 -7 C-10 -17 -2 -17 1 -7 Q-6 -3 -5 6 Z" fill="url(#roseBg4)" stroke="#fff4ef" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-9 2 C-12 -8 -2 -14 6 -10 C12 -6 10 4 2 6 C-4 8 -8 2 -4 -3 C-1 -6 4 -4 3 0" fill="none" stroke="#e0745f" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<path d="M-12 4 C-10 12 6 14 12 4" fill="none" stroke="#fff4ef" stroke-width="1.4" opacity="0.6"/>
</g>
<g id="roseC"><ellipse cx="4" cy="8" rx="66" ry="60" fill="#b0539b" opacity="0.18"/>
<path d="M0 -23 C17 -53 49 -52 61 -18 C69 18 42 36 12 19 Q22 -6 0 -23 Z" fill="#b0539b" opacity="0.28" transform="translate(-3 1)"/>
<path d="M0 -23 C17 -53 49 -52 61 -18 C69 18 42 36 12 19 Q22 -6 0 -23 Z" fill="url(#roseCg0)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M21 -13 C56 -15 69 13 42 42 C13 69 -15 56 -13 21 Q15 15 21 -13 Z" fill="#b0539b" opacity="0.28" transform="translate(-2 -2)"/>
<path d="M21 -13 C56 -15 69 13 42 42 C13 69 -15 56 -13 21 Q15 15 21 -13 Z" fill="url(#roseCg0)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M15 19 C20 56 -8 74 -40 51 C-69 26 -59 -5 -23 -10 Q-14 18 15 19 Z" fill="#b0539b" opacity="0.28" transform="translate(2 -2)"/>
<path d="M15 19 C20 56 -8 74 -40 51 C-69 26 -59 -5 -23 -10 Q-14 18 15 19 Z" fill="url(#roseCg0)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-12 21 C-45 38 -74 19 -66 -18 C-54 -54 -19 -56 0 -24 Q-23 -6 -12 21 Z" fill="#b0539b" opacity="0.28" transform="translate(3 1)"/>
<path d="M-12 21 C-45 38 -74 19 -66 -18 C-54 -54 -19 -56 0 -24 Q-23 -6 -12 21 Z" fill="url(#roseCg0)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-21 -3 C-47 -25 -41 -55 -8 -61 C26 -64 39 -36 20 -9 Q-3 -22 -21 -3 Z" fill="#b0539b" opacity="0.28" transform="translate(0 3)"/>
<path d="M-21 -3 C-47 -25 -41 -55 -8 -61 C26 -64 39 -36 20 -9 Q-3 -22 -21 -3 Z" fill="url(#roseCg0)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-15 -10 C-26 -34 -11 -54 16 -46 C42 -35 42 -11 18 1 Q6 -17 -15 -10 Z" fill="#b0539b" opacity="0.28" transform="translate(-1 3)"/>
<path d="M-15 -10 C-26 -34 -11 -54 16 -46 C42 -35 42 -11 18 1 Q6 -17 -15 -10 Z" fill="url(#roseCg1)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M3 -17 C21 -39 48 -35 53 -8 C56 20 31 31 7 16 Q19 -3 3 -17 Z" fill="#b0539b" opacity="0.28" transform="translate(-3 0)"/>
<path d="M3 -17 C21 -39 48 -35 53 -8 C56 20 31 31 7 16 Q19 -3 3 -17 Z" fill="url(#roseCg1)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M20 -2 C46 10 46 36 17 48 C-13 57 -29 37 -16 11 Q6 17 20 -2 Z" fill="#b0539b" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M20 -2 C46 10 46 36 17 48 C-13 57 -29 37 -16 11 Q6 17 20 -2 Z" fill="url(#roseCg1)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 17 C2 45 -23 55 -42 33 C-59 10 -43 -12 -15 -11 Q-15 12 7 17 Z" fill="#b0539b" opacity="0.28" transform="translate(2 -2)"/>
<path d="M7 17 C2 45 -23 55 -42 33 C-59 10 -43 -12 -15 -11 Q-15 12 7 17 Z" fill="url(#roseCg1)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-13 10 C-39 12 -55 -8 -41 -30 C-25 -50 -1 -41 5 -16 Q-15 -11 -13 10 Z" fill="#b0539b" opacity="0.28" transform="translate(2 2)"/>
<path d="M-13 10 C-39 12 -55 -8 -41 -30 C-25 -50 -1 -41 5 -16 Q-15 -11 -13 10 Z" fill="url(#roseCg1)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-11 -10 C-20 -29 -7 -41 15 -32 C36 -21 35 -3 15 3 Q6 -12 -11 -10 Z" fill="#b0539b" opacity="0.28" transform="translate(-1 3)"/>
<path d="M-11 -10 C-20 -29 -7 -41 15 -32 C36 -21 35 -3 15 3 Q6 -12 -11 -10 Z" fill="url(#roseCg2)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -14 C22 -27 40 -19 38 5 C34 28 15 32 2 15 Q14 2 6 -14 Z" fill="#b0539b" opacity="0.28" transform="translate(-3 0)"/>
<path d="M6 -14 C22 -27 40 -19 38 5 C34 28 15 32 2 15 Q14 2 6 -14 Z" fill="url(#roseCg2)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M14 3 C30 17 24 35 2 37 C-20 37 -28 20 -13 5 Q1 14 14 3 Z" fill="#b0539b" opacity="0.28" transform="translate(0 -3)"/>
<path d="M14 3 C30 17 24 35 2 37 C-20 37 -28 20 -13 5 Q1 14 14 3 Z" fill="url(#roseCg2)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 13 C-9 31 -29 33 -37 14 C-44 -5 -28 -17 -8 -10 Q-14 5 1 13 Z" fill="#b0539b" opacity="0.28" transform="translate(3 -1)"/>
<path d="M1 13 C-9 31 -29 33 -37 14 C-44 -5 -28 -17 -8 -10 Q-14 5 1 13 Z" fill="url(#roseCg2)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-13 5 C-33 3 -39 -14 -23 -29 C-6 -41 9 -31 8 -11 Q-9 -10 -13 5 Z" fill="#b0539b" opacity="0.28" transform="translate(2 2)"/>
<path d="M-13 5 C-33 3 -39 -14 -23 -29 C-6 -41 9 -31 8 -11 Q-9 -10 -13 5 Z" fill="url(#roseCg2)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-1 -11 C5 -25 19 -25 26 -10 C31 7 20 16 6 9 Q9 -4 -1 -11 Z" fill="#b0539b" opacity="0.28" transform="translate(-3 1)"/>
<path d="M-1 -11 C5 -25 19 -25 26 -10 C31 7 20 16 6 9 Q9 -4 -1 -11 Z" fill="url(#roseCg3)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M10 1 C23 9 22 22 6 26 C-11 29 -18 18 -9 5 Q2 10 10 1 Z" fill="#b0539b" opacity="0.28" transform="translate(-1 -3)"/>
<path d="M10 1 C23 9 22 22 6 26 C-11 29 -18 18 -9 5 Q2 10 10 1 Z" fill="url(#roseCg3)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 11 C-5 25 -19 25 -26 10 C-31 -6 -20 -15 -6 -9 Q-9 4 1 11 Z" fill="#b0539b" opacity="0.28" transform="translate(3 -1)"/>
<path d="M1 11 C-5 25 -19 25 -26 10 C-31 -6 -20 -15 -6 -9 Q-9 4 1 11 Z" fill="url(#roseCg3)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-10 1 C-24 -5 -25 -19 -10 -25 C5 -31 14 -20 8 -6 Q-4 -9 -10 1 Z" fill="#b0539b" opacity="0.28" transform="translate(1 3)"/>
<path d="M-10 1 C-24 -5 -25 -19 -10 -25 C5 -31 14 -20 8 -6 Q-4 -9 -10 1 Z" fill="url(#roseCg3)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M5 -5 C15 -9 22 -2 17 9 C11 19 2 18 -1 7 Q6 3 5 -5 Z" fill="#b0539b" opacity="0.28" transform="translate(-3 -1)"/>
<path d="M5 -5 C15 -9 22 -2 17 9 C11 19 2 18 -1 7 Q6 3 5 -5 Z" fill="url(#roseCg4)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M3 7 C3 17 -5 21 -14 12 C-21 3 -17 -5 -6 -4 Q-5 5 3 7 Z" fill="#b0539b" opacity="0.28" transform="translate(2 -2)"/>
<path d="M3 7 C3 17 -5 21 -14 12 C-21 3 -17 -5 -6 -4 Q-5 5 3 7 Z" fill="url(#roseCg4)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 -2 C-13 -9 -10 -17 0 -17 C10 -17 13 -9 6 -2 Q0 -6 -6 -2 Z" fill="#b0539b" opacity="0.28" transform="translate(0 3)"/>
<path d="M-6 -2 C-13 -9 -10 -17 0 -17 C10 -17 13 -9 6 -2 Q0 -6 -6 -2 Z" fill="url(#roseCg4)" stroke="#fdf4ff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-9 2 C-12 -8 -2 -14 6 -10 C12 -6 10 4 2 6 C-4 8 -8 2 -4 -3 C-1 -6 4 -4 3 0" fill="none" stroke="#b0539b" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<path d="M-12 4 C-10 12 6 14 12 4" fill="none" stroke="#fdf4ff" stroke-width="1.4" opacity="0.6"/>
</g>
<g id="gerbA">
<path d="M-3 -8 C-5 -27 -5 -54 0 -56 C5 -54 5 -27 3 -8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M0 -8 C2 -27 9 -54 14 -54 C19 -51 12 -25 5 -7 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M2 -8 C9 -26 22 -49 28 -48 C32 -44 18 -21 6 -6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M4 -7 C16 -22 35 -42 40 -40 C42 -35 22 -16 7 -4 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -6 C21 -18 44 -32 48 -28 C49 -22 26 -9 8 -2 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 -5 C25 -12 51 -19 54 -14 C54 -9 27 -2 8 0 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 -3 C27 -5 54 -5 56 0 C54 5 27 5 8 3 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 0 C27 2 54 9 54 14 C51 19 25 12 7 5 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 2 C26 9 49 22 48 28 C44 32 21 18 6 6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 4 C22 16 42 35 40 40 C35 42 16 22 4 7 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 6 C18 21 32 44 28 48 C22 49 9 26 2 8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M5 7 C12 25 19 51 14 54 C9 54 2 27 0 8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M3 8 C5 27 5 54 0 56 C-5 54 -5 27 -3 8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M0 8 C-2 27 -9 54 -14 54 C-19 51 -12 25 -5 7 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-2 8 C-9 26 -22 49 -28 48 C-32 44 -18 21 -6 6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 7 C-16 22 -35 42 -40 40 C-42 35 -22 16 -7 4 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 6 C-21 18 -44 32 -48 28 C-49 22 -26 9 -8 2 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 5 C-25 12 -51 19 -54 14 C-54 9 -27 2 -8 0 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 3 C-27 5 -54 5 -56 0 C-54 -5 -27 -5 -8 -3 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 0 C-27 -2 -54 -9 -54 -14 C-51 -19 -25 -12 -7 -5 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 -2 C-26 -9 -49 -22 -48 -28 C-44 -32 -21 -18 -6 -6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -4 C-22 -16 -42 -35 -40 -40 C-35 -42 -16 -22 -4 -7 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 -6 C-18 -21 -32 -44 -28 -48 C-22 -49 -9 -26 -2 -8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-5 -7 C-12 -25 -19 -51 -14 -54 C-9 -54 -2 -27 0 -8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-1 -8 C-1 -22 2 -44 7 -45 C11 -43 8 -21 4 -8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M2 -8 C6 -21 16 -41 21 -41 C24 -37 14 -18 6 -6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M4 -7 C13 -18 28 -34 33 -33 C34 -28 18 -13 7 -4 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -6 C18 -14 37 -24 41 -21 C41 -16 21 -6 8 -2 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 -4 C21 -8 43 -11 45 -7 C44 -2 22 1 8 1 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 -1 C22 -1 44 2 45 7 C43 11 21 8 8 4 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 2 C21 6 41 16 41 21 C37 24 18 14 6 6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 4 C18 13 34 28 33 33 C28 34 13 18 4 7 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 6 C14 18 24 37 21 41 C16 41 6 21 2 8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M4 8 C8 21 11 43 7 45 C2 44 -1 22 -1 8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 8 C1 22 -2 44 -7 45 C-11 43 -8 21 -4 8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-2 8 C-6 21 -16 41 -21 41 C-24 37 -14 18 -6 6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 7 C-13 18 -28 34 -33 33 C-34 28 -18 13 -7 4 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 6 C-18 14 -37 24 -41 21 C-41 16 -21 6 -8 2 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 4 C-21 8 -43 11 -45 7 C-44 2 -22 -1 -8 -1 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 1 C-22 1 -44 -2 -45 -7 C-43 -11 -21 -8 -8 -4 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 -2 C-21 -6 -41 -16 -41 -21 C-37 -24 -18 -14 -6 -6 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -4 C-18 -13 -34 -28 -33 -33 C-28 -34 -13 -18 -4 -7 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 -6 C-14 -18 -24 -37 -21 -41 C-16 -41 -6 -21 -2 -8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 -8 C-8 -21 -11 -43 -7 -45 C-2 -44 1 -22 1 -8 Z" fill="url(#gerbAg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<circle r="15" fill="#e7b24a"/><circle r="11" fill="#6b4220"/><circle r="6" fill="#3e2612"/>
<circle cx="0" cy="-13" r="1.4" fill="#ffe08a"/>
<circle cx="4" cy="-12" r="1.4" fill="#ffe08a"/>
<circle cx="8" cy="-10" r="1.4" fill="#ffe08a"/>
<circle cx="11" cy="-7" r="1.4" fill="#ffe08a"/>
<circle cx="13" cy="-2" r="1.4" fill="#ffe08a"/>
<circle cx="13" cy="2" r="1.4" fill="#ffe08a"/>
<circle cx="11" cy="6" r="1.4" fill="#ffe08a"/>
<circle cx="8" cy="10" r="1.4" fill="#ffe08a"/>
<circle cx="4" cy="12" r="1.4" fill="#ffe08a"/>
<circle cx="0" cy="13" r="1.4" fill="#ffe08a"/>
<circle cx="-4" cy="12" r="1.4" fill="#ffe08a"/>
<circle cx="-8" cy="10" r="1.4" fill="#ffe08a"/>
<circle cx="-11" cy="7" r="1.4" fill="#ffe08a"/>
<circle cx="-13" cy="2" r="1.4" fill="#ffe08a"/>
<circle cx="-13" cy="-2" r="1.4" fill="#ffe08a"/>
<circle cx="-11" cy="-6" r="1.4" fill="#ffe08a"/>
<circle cx="-8" cy="-10" r="1.4" fill="#ffe08a"/>
<circle cx="-4" cy="-12" r="1.4" fill="#ffe08a"/>
</g>
<g id="gerbB">
<path d="M-3 -8 C-5 -27 -5 -54 0 -56 C5 -54 5 -27 3 -8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M0 -8 C2 -27 9 -54 14 -54 C19 -51 12 -25 5 -7 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M2 -8 C9 -26 22 -49 28 -48 C32 -44 18 -21 6 -6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M4 -7 C16 -22 35 -42 40 -40 C42 -35 22 -16 7 -4 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -6 C21 -18 44 -32 48 -28 C49 -22 26 -9 8 -2 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 -5 C25 -12 51 -19 54 -14 C54 -9 27 -2 8 0 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 -3 C27 -5 54 -5 56 0 C54 5 27 5 8 3 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 0 C27 2 54 9 54 14 C51 19 25 12 7 5 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 2 C26 9 49 22 48 28 C44 32 21 18 6 6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 4 C22 16 42 35 40 40 C35 42 16 22 4 7 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 6 C18 21 32 44 28 48 C22 49 9 26 2 8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M5 7 C12 25 19 51 14 54 C9 54 2 27 0 8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M3 8 C5 27 5 54 0 56 C-5 54 -5 27 -3 8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M0 8 C-2 27 -9 54 -14 54 C-19 51 -12 25 -5 7 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-2 8 C-9 26 -22 49 -28 48 C-32 44 -18 21 -6 6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 7 C-16 22 -35 42 -40 40 C-42 35 -22 16 -7 4 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 6 C-21 18 -44 32 -48 28 C-49 22 -26 9 -8 2 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 5 C-25 12 -51 19 -54 14 C-54 9 -27 2 -8 0 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 3 C-27 5 -54 5 -56 0 C-54 -5 -27 -5 -8 -3 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 0 C-27 -2 -54 -9 -54 -14 C-51 -19 -25 -12 -7 -5 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 -2 C-26 -9 -49 -22 -48 -28 C-44 -32 -21 -18 -6 -6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -4 C-22 -16 -42 -35 -40 -40 C-35 -42 -16 -22 -4 -7 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 -6 C-18 -21 -32 -44 -28 -48 C-22 -49 -9 -26 -2 -8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-5 -7 C-12 -25 -19 -51 -14 -54 C-9 -54 -2 -27 0 -8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-1 -8 C-1 -22 2 -44 7 -45 C11 -43 8 -21 4 -8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M2 -8 C6 -21 16 -41 21 -41 C24 -37 14 -18 6 -6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M4 -7 C13 -18 28 -34 33 -33 C34 -28 18 -13 7 -4 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 -6 C18 -14 37 -24 41 -21 C41 -16 21 -6 8 -2 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 -4 C21 -8 43 -11 45 -7 C44 -2 22 1 8 1 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 -1 C22 -1 44 2 45 7 C43 11 21 8 8 4 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M8 2 C21 6 41 16 41 21 C37 24 18 14 6 6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M7 4 C18 13 34 28 33 33 C28 34 13 18 4 7 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M6 6 C14 18 24 37 21 41 C16 41 6 21 2 8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M4 8 C8 21 11 43 7 45 C2 44 -1 22 -1 8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M1 8 C1 22 -2 44 -7 45 C-11 43 -8 21 -4 8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-2 8 C-6 21 -16 41 -21 41 C-24 37 -14 18 -6 6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 7 C-13 18 -28 34 -33 33 C-34 28 -18 13 -7 4 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 6 C-18 14 -37 24 -41 21 C-41 16 -21 6 -8 2 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 4 C-21 8 -43 11 -45 7 C-44 2 -22 -1 -8 -1 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 1 C-22 1 -44 -2 -45 -7 C-43 -11 -21 -8 -8 -4 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-8 -2 C-21 -6 -41 -16 -41 -21 C-37 -24 -18 -14 -6 -6 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-7 -4 C-18 -13 -34 -28 -33 -33 C-28 -34 -13 -18 -4 -7 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-6 -6 C-14 -18 -24 -37 -21 -41 C-16 -41 -6 -21 -2 -8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<path d="M-4 -8 C-8 -21 -11 -43 -7 -45 C-2 -44 1 -22 1 -8 Z" fill="url(#gerbBg)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.8"/>
<circle r="15" fill="#e7b24a"/><circle r="11" fill="#6b4220"/><circle r="6" fill="#3e2612"/>
<circle cx="0" cy="-13" r="1.4" fill="#ffe08a"/>
<circle cx="4" cy="-12" r="1.4" fill="#ffe08a"/>
<circle cx="8" cy="-10" r="1.4" fill="#ffe08a"/>
<circle cx="11" cy="-7" r="1.4" fill="#ffe08a"/>
<circle cx="13" cy="-2" r="1.4" fill="#ffe08a"/>
<circle cx="13" cy="2" r="1.4" fill="#ffe08a"/>
<circle cx="11" cy="6" r="1.4" fill="#ffe08a"/>
<circle cx="8" cy="10" r="1.4" fill="#ffe08a"/>
<circle cx="4" cy="12" r="1.4" fill="#ffe08a"/>
<circle cx="0" cy="13" r="1.4" fill="#ffe08a"/>
<circle cx="-4" cy="12" r="1.4" fill="#ffe08a"/>
<circle cx="-8" cy="10" r="1.4" fill="#ffe08a"/>
<circle cx="-11" cy="7" r="1.4" fill="#ffe08a"/>
<circle cx="-13" cy="2" r="1.4" fill="#ffe08a"/>
<circle cx="-13" cy="-2" r="1.4" fill="#ffe08a"/>
<circle cx="-11" cy="-6" r="1.4" fill="#ffe08a"/>
<circle cx="-8" cy="-10" r="1.4" fill="#ffe08a"/>
<circle cx="-4" cy="-12" r="1.4" fill="#ffe08a"/>
</g>
<g id="lilyA">
<path d="M0 0 C8 -25 43 -43 68 -39 C59 -15 26 6 0 0 Z" fill="url(#lilyAg)" stroke="#f7c9da" stroke-width="1"/>
<path d="M7 -4 L41 -23" stroke="#e57aa3" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
<circle cx="11" cy="-7" r="1.3" fill="#c44f7e"/>
<circle cx="10" cy="-9" r="1.3" fill="#c44f7e"/>
<circle cx="25" cy="-12" r="1.3" fill="#c44f7e"/>
<circle cx="15" cy="-3" r="1.3" fill="#c44f7e"/>
<path d="M0 0 C18 19 16 58 0 78 C-16 58 -18 20 0 0 Z" fill="url(#lilyAg)" stroke="#f7c9da" stroke-width="1"/>
<path d="M0 8 L0 47" stroke="#e57aa3" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
<circle cx="-3" cy="25" r="1.3" fill="#c44f7e"/>
<circle cx="4" cy="30" r="1.3" fill="#c44f7e"/>
<circle cx="-6" cy="16" r="1.3" fill="#c44f7e"/>
<circle cx="-5" cy="20" r="1.3" fill="#c44f7e"/>
<path d="M0 0 C-26 6 -59 -15 -68 -39 C-43 -43 -8 -25 0 0 Z" fill="url(#lilyAg)" stroke="#f7c9da" stroke-width="1"/>
<path d="M-7 -4 L-41 -23" stroke="#e57aa3" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
<circle cx="-28" cy="-16" r="1.3" fill="#c44f7e"/>
<circle cx="-11" cy="-11" r="1.3" fill="#c44f7e"/>
<circle cx="-20" cy="-10" r="1.3" fill="#c44f7e"/>
<circle cx="-15" cy="-6" r="1.3" fill="#c44f7e"/>
<path d="M0 0 C-18 -18 -16 -54 0 -72 C16 -54 18 -18 0 0 Z" fill="url(#lilyAg)" stroke="#f7c9da" stroke-width="1"/>
<path d="M0 -8 L0 -43" stroke="#e57aa3" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
<circle cx="-2" cy="-26" r="1.3" fill="#c44f7e"/>
<circle cx="-6" cy="-23" r="1.3" fill="#c44f7e"/>
<circle cx="-1" cy="-12" r="1.3" fill="#c44f7e"/>
<circle cx="-2" cy="-24" r="1.3" fill="#c44f7e"/>
<path d="M0 0 C25 -7 55 13 62 36 C39 41 7 25 0 0 Z" fill="url(#lilyAg)" stroke="#f7c9da" stroke-width="1"/>
<path d="M7 4 L37 22" stroke="#e57aa3" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
<circle cx="11" cy="7" r="1.3" fill="#c44f7e"/>
<circle cx="21" cy="19" r="1.3" fill="#c44f7e"/>
<circle cx="9" cy="12" r="1.3" fill="#c44f7e"/>
<circle cx="12" cy="4" r="1.3" fill="#c44f7e"/>
<path d="M0 0 C-7 25 -39 41 -62 36 C-55 13 -25 -7 0 0 Z" fill="url(#lilyAg)" stroke="#f7c9da" stroke-width="1"/>
<path d="M-7 4 L-37 22" stroke="#e57aa3" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
<circle cx="-17" cy="6" r="1.3" fill="#c44f7e"/>
<circle cx="-15" cy="14" r="1.3" fill="#c44f7e"/>
<circle cx="-27" cy="10" r="1.3" fill="#c44f7e"/>
<circle cx="-12" cy="10" r="1.3" fill="#c44f7e"/>
<path d="M0 0 Q12 -17 11 -36" stroke="#cfe3b0" stroke-width="1.6" fill="none"/><ellipse cx="11" cy="-36" rx="2.4" ry="5" fill="#c9692e" transform="rotate(17 11 -36)"/>
<path d="M0 0 Q21 1 37 -8" stroke="#cfe3b0" stroke-width="1.6" fill="none"/><ellipse cx="37" cy="-8" rx="2.4" ry="5" fill="#c9692e" transform="rotate(77 37 -8)"/>
<path d="M0 0 Q9 19 26 28" stroke="#cfe3b0" stroke-width="1.6" fill="none"/><ellipse cx="26" cy="28" rx="2.4" ry="5" fill="#c9692e" transform="rotate(137 26 28)"/>
<path d="M0 0 Q-12 17 -11 36" stroke="#cfe3b0" stroke-width="1.6" fill="none"/><ellipse cx="-11" cy="36" rx="2.4" ry="5" fill="#c9692e" transform="rotate(197 -11 36)"/>
<path d="M0 0 Q-21 -1 -37 8" stroke="#cfe3b0" stroke-width="1.6" fill="none"/><ellipse cx="-37" cy="8" rx="2.4" ry="5" fill="#c9692e" transform="rotate(257 -37 8)"/>
<path d="M0 0 Q-9 -19 -26 -28" stroke="#cfe3b0" stroke-width="1.6" fill="none"/><ellipse cx="-26" cy="-28" rx="2.4" ry="5" fill="#c9692e" transform="rotate(317 -26 -28)"/>
</g>
<g id="leaf"><path d="M0 0 C18 -18 52 -22 80 -6 C52 8 20 10 0 0 Z" fill="url(#leafg)"/><path d="M4 0 C30 -6 52 -7 76 -6" stroke="#e9f4e3" stroke-opacity="0.7" stroke-width="1.2" fill="none"/></g>
<g id="breath">
<circle cx="-14" cy="-32" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="-34" cy="-13" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="-35" cy="-15" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="-5" cy="-37" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="-6" cy="1" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="-22" cy="-9" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="6" cy="-20" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="-36" cy="3" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="-28" cy="-34" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="25" cy="-31" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="11" cy="-21" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="-35" cy="-37" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="14" cy="-19" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="7" cy="-17" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="24" cy="-5" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="6" cy="-14" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="18" cy="-26" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="-31" cy="-19" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="-28" cy="-16" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="13" cy="-2" r="2" fill="#ffffff" opacity="0.9"/>
<circle cx="30" cy="-24" r="3" fill="#ffffff" opacity="0.9"/>
<circle cx="8" cy="-11" r="2" fill="#ffffff" opacity="0.9"/>
<path d="M0 40 Q6 20 20 -2" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
<path d="M0 40 Q0 20 -2 -10" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
<path d="M0 40 Q-8 20 -26 -9" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
<path d="M0 40 Q3 20 9 0" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
<path d="M0 40 Q6 20 19 -21" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
<path d="M0 40 Q-2 20 -7 -10" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
<path d="M0 40 Q-9 20 -29 -16" stroke="#a9c9a2" stroke-width="0.8" fill="none"/>
</g>
</defs>
<style>
.s1{stop-color:#fde6f0}.s2{stop-color:#f8dcec}.s3{stop-color:#eedff7}.s4{stop-color:#fff0e6}
.ga{stop-color:#ffcfe1}.gb{stop-color:#e6d6ff}.gc{stop-color:#ffe3cf}.rc{stop-color:#fffaf2}
.dust{fill:#ffffff}.flowers{opacity:1}.moon{opacity:0}
.rays{animation:shimmer 14s ease-in-out infinite alternate}
.orb{animation:floaty 18s ease-in-out infinite alternate}.o1{animation-duration:23s;animation-delay:-6s}.o2{animation-duration:27s;animation-delay:-12s}.o3{animation-duration:20s;animation-delay:-3s}
.dust{animation:glint 6s ease-in-out infinite}.d1{animation-delay:-2s;animation-duration:7.5s}.d2{animation-delay:-4s;animation-duration:9s}
.fall{animation:fall 34s linear infinite}.f1{animation-duration:41s;animation-delay:-14s}.f2{animation-duration:38s;animation-delay:-27s}
.swayR{transform-box:view-box;transform-origin:1600px 1000px;animation:sway 12s ease-in-out infinite alternate}
.swayL{transform-box:view-box;transform-origin:0px 1000px;animation:sway 14s ease-in-out infinite alternate-reverse}
.swayT{transform-box:view-box;transform-origin:1600px 0px;animation:sway 16s ease-in-out infinite alternate}
.fly{animation:flyabout 40s ease-in-out infinite alternate}
.flap{transform-box:fill-box;transform-origin:50% 50%;animation:flap 1.6s ease-in-out infinite alternate}
@keyframes shimmer{from{opacity:0.55}to{opacity:1}}
@keyframes floaty{from{transform:translate(0px,0px)}to{transform:translate(30px,-50px)}}
@keyframes glint{0%,100%{opacity:0.25}50%{opacity:0.9}}
@keyframes fall{0%{transform:translate(0px,0px) rotate(0deg);opacity:0}8%{opacity:0.85}90%{opacity:0.85}100%{transform:translate(-260px,1150px) rotate(320deg);opacity:0}}
@keyframes sway{from{transform:rotate(-0.8deg)}to{transform:rotate(0.8deg)}}
@keyframes flyabout{0%{transform:translate(0px,0px)}50%{transform:translate(-90px,40px)}100%{transform:translate(-40px,-60px)}}
@keyframes flap{from{transform:scaleX(1)}to{transform:scaleX(0.55)}}
@media (prefers-color-scheme: dark){
.s1{stop-color:#21122b}.s2{stop-color:#2f1736}.s3{stop-color:#3a1f47}.s4{stop-color:#47213d}
.ga{stop-color:#7a2c5c}.gb{stop-color:#4b347e}.gc{stop-color:#6f3a52}.rc{stop-color:#e9d8ff}
.dust{fill:#fff1c4}.flowers{opacity:0.88}.moon{opacity:1}.raysw{opacity:0.35}.orbs{opacity:0.4}
}
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<ellipse cx="1380" cy="160" rx="560" ry="380" fill="url(#glowA)"/>
<ellipse cx="220" cy="720" rx="560" ry="400" fill="url(#glowB)"/>
<ellipse cx="900" cy="1000" rx="680" ry="300" fill="url(#glowC)"/>
<g class="moon"><circle cx="1300" cy="150" r="70" fill="#fff3d6" opacity="0.12"/><path d="M1300 110 A42 42 0 1 0 1336 176 A36 36 0 0 1 1300 110 Z" fill="#fff3d6"/></g>
<g class="raysw"><g class="rays"><path d="M1240 -20 L1340 -20 L980 1000 L760 1000 Z" fill="url(#ray)"/><path d="M1390 -20 L1440 -20 L1260 1000 L1120 1000 Z" fill="url(#ray)" opacity="0.7"/><path d="M1080 -20 L1120 -20 L560 1000 L440 1000 Z" fill="url(#ray)" opacity="0.5"/></g></g>
<g class="orbs">
<circle class="orb o0" cx="460" cy="279" r="40" fill="url(#orbg)"/>
<circle class="orb o1" cx="92" cy="634" r="40" fill="url(#orbg)"/>
<circle class="orb o2" cx="42" cy="454" r="25" fill="url(#orbg)"/>
<circle class="orb o3" cx="277" cy="43" r="37" fill="url(#orbg)"/>
<circle class="orb o0" cx="469" cy="202" r="24" fill="url(#orbg)"/>
<circle class="orb o1" cx="464" cy="672" r="23" fill="url(#orbg)"/>
<circle class="orb o2" cx="402" cy="733" r="32" fill="url(#orbg)"/>
<circle class="orb o3" cx="95" cy="658" r="35" fill="url(#orbg)"/>
<circle class="orb o0" cx="1422" cy="308" r="21" fill="url(#orbg)"/>
<circle class="orb o1" cx="1411" cy="636" r="27" fill="url(#orbg)"/>
<circle class="orb o2" cx="174" cy="625" r="42" fill="url(#orbg)"/>
<circle class="orb o3" cx="1128" cy="871" r="35" fill="url(#orbg)"/>
<circle class="orb o0" cx="1221" cy="185" r="23" fill="url(#orbg)"/>
<circle class="orb o1" cx="526" cy="324" r="15" fill="url(#orbg)"/>
<circle class="orb o2" cx="1209" cy="382" r="29" fill="url(#orbg)"/>
<circle class="orb o3" cx="251" cy="91" r="40" fill="url(#orbg)"/></g>
<circle class="dust d0" cx="1089" cy="489" r="1"/>
<circle class="dust d1" cx="1276" cy="748" r="2"/>
<circle class="dust d2" cx="856" cy="659" r="1"/>
<circle class="dust d0" cx="1179" cy="252" r="1"/>
<circle class="dust d1" cx="425" cy="729" r="1"/>
<circle class="dust d2" cx="1184" cy="976" r="2"/>
<circle class="dust d0" cx="612" cy="479" r="2"/>
<circle class="dust d1" cx="1227" cy="617" r="2"/>
<circle class="dust d2" cx="124" cy="147" r="2"/>
<circle class="dust d0" cx="1189" cy="304" r="2"/>
<circle class="dust d1" cx="20" cy="61" r="2"/>
<circle class="dust d2" cx="1075" cy="692" r="2"/>
<circle class="dust d0" cx="465" cy="517" r="2"/>
<circle class="dust d1" cx="746" cy="119" r="2"/>
<circle class="dust d2" cx="319" cy="978" r="3"/>
<circle class="dust d0" cx="28" cy="459" r="2"/>
<circle class="dust d1" cx="1549" cy="449" r="2"/>
<circle class="dust d2" cx="336" cy="946" r="1"/>
<g class="flowers">
<g class="swayT"><use href="#leaf" transform="translate(1560 60) rotate(150) scale(1)"/><use href="#leaf" transform="translate(1470 20) rotate(170) scale(1)"/><use href="#breath" transform="translate(1500 90) rotate(0) scale(1)"/><use href="#leaf" transform="translate(1420 0) rotate(175) scale(1)"/><use href="#roseA" transform="translate(1570 20) rotate(20) scale(1)"/><use href="#gerbB" transform="translate(1460 -15) rotate(0) scale(1)"/><use href="#roseC" transform="translate(1610 110) rotate(0) scale(1)"/></g>
<g class="swayL"><use href="#leaf" transform="translate(60 960) rotate(-40) scale(1)"/><use href="#leaf" transform="translate(170 1000) rotate(-20) scale(1)"/><use href="#breath" transform="translate(120 900) rotate(0) scale(1)"/><use href="#breath" transform="translate(260 980) rotate(0) scale(1)"/><use href="#leaf" transform="translate(-20 870) rotate(-60) scale(1)"/><use href="#lilyA" transform="translate(30 800) rotate(-20) scale(1)"/><use href="#roseB" transform="translate(90 935) rotate(0) scale(2)"/><use href="#gerbA" transform="translate(240 990) rotate(20) scale(1)"/><use href="#roseC" transform="translate(330 1020) rotate(0) scale(1)"/><use href="#roseA" transform="translate(-10 1010) rotate(50) scale(1)"/></g>
<g class="swayR"><use href="#leaf" transform="translate(1180 1000) rotate(-165) scale(2)"/><use href="#leaf" transform="translate(1250 920) rotate(-140) scale(2)"/><use href="#leaf" transform="translate(1420 800) rotate(-110) scale(2)"/><use href="#leaf" transform="translate(1540 700) rotate(-95) scale(1)"/><use href="#leaf" transform="translate(1600 640) rotate(-85) scale(1)"/><use href="#leaf" transform="translate(1320 1000) rotate(-175) scale(2)"/><use href="#leaf" transform="translate(1500 900) rotate(-130) scale(1)"/><use href="#leaf" transform="translate(1290 960) rotate(-150) scale(1)"/><use href="#leaf" transform="translate(1360 880) rotate(-120) scale(1)"/><use href="#leaf" transform="translate(1500 820) rotate(-100) scale(1)"/><use href="#leaf" transform="translate(1580 760) rotate(-80) scale(1)"/><use href="#leaf" transform="translate(1440 980) rotate(-170) scale(1)"/><use href="#leaf" transform="translate(1230 1000) rotate(-160) scale(1)"/><use href="#breath" transform="translate(1330 900) rotate(0) scale(1)"/><use href="#breath" transform="translate(1560 700) rotate(0) scale(1)"/><use href="#breath" transform="translate(1230 960) rotate(0) scale(1)"/><use href="#breath" transform="translate(1450 760) rotate(0) scale(1)"/><use href="#lilyA" transform="translate(1545 640) rotate(15) scale(1)"/><use href="#lilyA" transform="translate(1300 880) rotate(-25) scale(1)"/><use href="#gerbA" transform="translate(1380 920) rotate(10) scale(1)"/><use href="#roseA" transform="translate(1500 860) rotate(0) scale(2)"/><use href="#roseB" transform="translate(1610 770) rotate(30) scale(1)"/><use href="#gerbB" transform="translate(1600 975) rotate(0) scale(1)"/><use href="#roseC" transform="translate(1430 1010) rotate(40) scale(1)"/><use href="#roseA" transform="translate(1250 1005) rotate(60) scale(1)"/><use href="#roseB" transform="translate(1330 1040) rotate(20) scale(1)"/></g>
</g>
<g transform="translate(1180 330)"><g class="fly"><g class="flap"><path d="M0 0 C-20 -34 -46 -30 -42 -8 C-40 6 -18 8 0 0 Z M0 0 C-14 14 -34 26 -30 10 C-28 2 -12 0 0 0 Z M0 0 C20 -34 46 -30 42 -8 C40 6 18 8 0 0 Z M0 0 C14 14 34 26 30 10 C28 2 12 0 0 0 Z" fill="url(#wing)" stroke="#d9a6e8" stroke-width="1"/></g><ellipse rx="2.4" ry="12" fill="#7a4a6e"/></g></g>
<g class="fall f0"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#e8c9f3" opacity="0.8" transform="translate(351 -45) rotate(8)"/></g>
<g class="fall f1"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#ffc9d9" opacity="0.8" transform="translate(576 -66) rotate(237)"/></g>
<g class="fall f2"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#e8c9f3" opacity="0.8" transform="translate(1152 -27) rotate(275)"/></g>
<g class="fall f0"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#f6b7a6" opacity="0.8" transform="translate(1159 -50) rotate(261)"/></g>
<g class="fall f1"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#e8c9f3" opacity="0.8" transform="translate(1051 -77) rotate(264)"/></g>
<g class="fall f2"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#f7a9c5" opacity="0.8" transform="translate(1287 -72) rotate(298)"/></g>
<g class="fall f0"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#ffc9d9" opacity="0.8" transform="translate(968 -26) rotate(31)"/></g>
<g class="fall f1"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#f7a9c5" opacity="0.8" transform="translate(209 -42) rotate(136)"/></g>
<g class="fall f2"><path d="M0 0 C-8 -6 -6 -18 2 -20 C10 -16 10 -6 0 0 Z" fill="#f7a9c5" opacity="0.8" transform="translate(782 -77) rotate(225)"/></g>
</svg>`
