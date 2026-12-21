import { css } from "./lit-runtime.js";
export const styles = css`
  :host {
    --blue: #59caff;
    --green: #6fe4b0;
    --muted: #abc0d3;
    --amber: #ffc369;
    --line: #2b3c4d;
    --card: #142231;
    display: block;
    height: 100vh;
    height: 100dvh;
    overflow: auto;
    color: #f3f8ff;
    background: #0b141f;
    color-scheme: dark;
    font:
      16px/1.4 -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      Roboto,
      sans-serif;
    font-variant-numeric: tabular-nums;
  }
  * {
    box-sizing: border-box;
  }
  header,
  .row,
  .title,
  .between,
  button,
  .status,
  .date,
  .med,
  .toolbar {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .between,
  .row {
    justify-content: space-between;
  }
  header {
    border-bottom: 1px solid var(--line);
    background: #101e2b;
  }
  .toolbar {
    width: 100%;
    margin: auto;
    max-width: 1072px;
    padding: 12px 20px;
    gap: 12px;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  h1 {
    font-size: clamp(17px, 4.8vw, 22px);
    letter-spacing: -0.4px;
  }
  h2 {
    font-size: 19px;
    letter-spacing: -0.35px;
  }
  h3 {
    font-size: 19px;
  }
  .tag {
    margin-left: auto;
    color: var(--blue);
    font-size: 12px;
    font-weight: 650;
    background: #153346;
    border-radius: 20px;
    padding: 4px 11px;
  }
  main {
    max-width: 1072px;
    margin: auto;
    padding: 24px 20px max(36px, env(safe-area-inset-bottom));
  }
  .date {
    margin: 0 0 20px;
    color: #c4d4e5;
    font-weight: 500;
    font-size: 16px;
  }
  svg {
    width: 21px;
    height: 21px;
    flex-shrink: 0;
    vertical-align: middle;
  }
  .layout {
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    gap: 26px;
    align-items: start;
  }
  .boxes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  section,
  article {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 17px;
  }
  article {
    padding: 16px;
    background: linear-gradient(145deg, #19312f, #12212d);
    border-color: #295046;
  }
  article.next {
    background: linear-gradient(145deg, #17344d, #122334);
    border-color: #29587a;
  }
  article .between {
    font-weight: 550;
    font-size: 13px;
    color: var(--muted);
  }
  .case {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    margin: 16px 0 12px;
    gap: 2px;
    color: var(--green);
    border: 1px solid #59978b;
    padding: 3px;
    border-radius: 8px;
    box-shadow: 0 3px #294b48;
  }
  .next .case {
    color: var(--blue);
    border-color: #4c819e;
    box-shadow: 0 3px #1c455d;
  }
  .case span {
    display: grid;
    justify-items: center;
    gap: 6px;
    border-radius: 3px;
    background: #ffffff0b;
    padding: 4px 0 6px;
    font-size: 11px;
    font-weight: 600;
  }
  .case span:after {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    border: 1px solid;
  }
  article.prior {
    background: var(--card);
    border-color: var(--line);
  }
  .prior .case,
  .prior .status {
    color: var(--muted);
    border-color: var(--line);
    box-shadow: none;
  }
  .prior .case span:after,
  .next .case span:after {
    background: transparent;
  }
  .period {
    font-size: 16px;
    font-weight: 500;
    margin-top: 3px;
  }
  .status {
    font-size: 14px;
    font-weight: 650;
    color: var(--green);
    gap: 5px;
  }
  .status svg {
    width: 17px;
    height: 17px;
  }
  .next .status,
  .blue {
    color: var(--blue);
  }
  button,
  select,
  input {
    font: inherit;
    border: 0;
    border-radius: 12px;
    min-height: 46px;
    color: inherit;
  }
  button {
    width: 100%;
    padding: 11px;
    justify-content: center;
    cursor: pointer;
    font-weight: 650;
    background: #223446;
    transition:
      filter 0.15s,
      transform 0.15s;
  }
  button:hover {
    filter: brightness(1.09);
  }
  button:active {
    transform: scale(0.985);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  button:focus-visible,
  select:focus-visible,
  input:focus-visible {
    outline: 3px solid #86ddff;
  }
  .primary {
    background: #58c7ff;
    color: #042135;
    margin: 15px 0 20px;
    min-height: 49px;
  }
  .outline {
    color: var(--blue);
    background: #102637;
    border: 1px solid #347ba0;
    margin-top: 14px;
  }
  .flat {
    background: transparent;
    color: var(--muted);
    font-size: 14px;
    font-weight: 500;
  }
  .flat svg {
    width: 17px;
  }
  .menu {
    width: 36px;
    min-height: 36px;
    padding: 0;
    margin-left: -7px;
  }
  .warn {
    background: #2b241c;
    border-color: #694b28;
    padding: 14px 17px;
  }
  .warn h2,
  .amber {
    color: var(--amber);
  }
  .warn p {
    color: #d8bf9c;
    font-size: 13px;
    margin: 4px 0 12px;
  }
  .warn .row {
    border-color: #513e28;
    padding: 9px 0;
  }
  .warn .row:last-child {
    padding-bottom: 0;
  }
  .stock {
    padding: 0 16px;
  }
  .stock h2 {
    padding: 15px 0;
  }
  .row {
    border-top: 1px solid var(--line);
    padding: 11px 0;
    font-size: 15px;
  }
  .row small,
  .sub {
    display: block;
    color: var(--muted);
    font-size: 13px;
    font-weight: 400;
  }
  .med {
    gap: 12px;
  }
  .med i {
    display: grid;
    place-items: center;
    width: 35px;
    height: 35px;
    border-radius: 11px;
    background: #20354a;
    color: #82ceff;
  }
  .med i svg {
    width: 19px;
  }
  .amount {
    font-size: 14px;
    font-weight: 650;
    color: var(--green);
    text-align: right;
  }
  .amount.low,
  .error {
    color: #ff997f;
  }
  .amount.mid {
    color: var(--amber);
  }
  .amount.variable {
    color: var(--muted);
  }
  .notice,
  .error {
    padding: 12px 14px;
    border-radius: 12px;
    background: #382329;
    margin: 10px 0;
    font-size: 14px;
  }
  .notice {
    background: #15302d;
    color: var(--green);
  }
  dialog {
    width: min(450px, 96%);
    padding: 20px;
    max-height: 90dvh;
    color: inherit;
    background: #142231;
    border-radius: 20px;
    border: 1px solid #455569;
    overscroll-behavior: contain;
  }
  dialog::backdrop {
    background: #020a13c9;
    backdrop-filter: blur(4px);
  }
  dialog p {
    font-size: 15px;
    color: #c2d4e5;
    margin: 10px 0;
  }
  dialog .primary {
    margin-bottom: 3px;
  }
  label {
    display: block;
    font-size: 14px;
    color: #c2d4e5;
    margin: 16px 0 8px;
  }
  input,
  select {
    display: block;
    width: 100%;
    color: #fff;
    font-size: 16px;
    margin-top: 6px;
    background: #0b1723;
    padding: 10px;
    border: 1px solid #43586b;
  }
  .check {
    display: grid;
    grid-template-columns: 2.4fr repeat(7, 1fr) 1.35fr;
    padding: 10px 0;
    font-size: 14px;
    border-bottom: 1px solid var(--line);
    text-align: center;
    align-items: center;
  }
  .check span:first-child {
    text-align: left;
  }
  .check b {
    text-align: right;
    color: var(--blue);
  }
  .check.head {
    font-size: 12px;
    color: var(--muted);
  }
  @media (max-width: 820px) {
    .layout {
      grid-template-columns: 1fr;
      gap: 18px;
    }
    main,
    .toolbar {
      max-width: 550px;
      padding-left: 14px;
      padding-right: 14px;
    }
    main {
      padding-top: 17px;
    }
    .date {
      margin-bottom: 15px;
      font-size: 15px;
    }
    .boxes {
      gap: 10px;
    }
    article {
      padding: 13px;
    }
    .case {
      margin-top: 13px;
    }
    .primary {
      margin: 13px 0 16px;
    }
    dialog .primary {
      margin-bottom: 3px;
    }
  }
  @media (max-width: 370px) {
    .boxes {
      gap: 6px;
    }
    article {
      padding: 10px;
    }
    .tag {
      padding: 3px 7px;
    }
    .toolbar {
      gap: 5px;
    }
    .period,
    .status {
      font-size: 13px;
    }
    .case span {
      font-size: 10px;
    }
    .amount {
      font-size: 12px;
    }
    .med {
      gap: 7px;
    }
    .stock,
    dialog {
      padding-left: 12px;
      padding-right: 12px;
    }
    .check {
      font-size: 12px;
    }
  }
  .topline,
  .fields,
  .switches,
  .actions,
  .balance {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .topline {
    margin-bottom: 16px;
    justify-content: space-between;
  }
  .date {
    margin: 0;
  }
  .chip {
    width: auto;
    min-height: 38px;
    flex-shrink: 0;
    color: var(--blue);
    background: #193247;
    padding: 8px 12px;
    font-size: 14px;
    gap: 5px;
    border-radius: 10px;
  }
  .chip svg {
    width: 17px;
    height: 17px;
  }
  .item {
    background: transparent;
    border-radius: 0;
    text-align: left;
    font-weight: 400;
    overflow-wrap: anywhere;
  }
  .item:hover {
    background: #ffffff08;
  }
  .item > svg {
    width: 16px;
    color: #8aa2b8;
  }
  .item .med {
    flex: 1;
    min-width: 0;
  }
  .med i {
    flex-shrink: 0;
  }
  .item .amount,
  .item .amber {
    flex-shrink: 0;
  }
  .recent {
    text-align: left;
    background: var(--card);
    border: 1px solid var(--line);
    margin-top: 16px;
    justify-content: start;
    padding: 14px 16px;
    font-size: 15px;
    overflow-wrap: anywhere;
  }
  .recent svg {
    color: var(--muted);
  }
  .recent .blue {
    margin-left: auto;
    font-size: 14px;
  }
  .recent small,
  .balance small,
  .entry small,
  .check small {
    display: block;
    color: var(--muted);
    font-weight: 400;
  }
  .entry {
    padding: 14px 0;
    border-top: 1px solid var(--line);
    overflow-wrap: anywhere;
  }
  .entry p {
    margin: 4px 0;
    font-size: 14px;
  }
  .entry button {
    margin-top: 12px;
  }
  .empty {
    padding: 0 0 16px;
    color: var(--muted);
  }
  dialog {
    width: min(560px, 96%);
    padding-bottom: 0;
    overflow-wrap: anywhere;
  }
  .actions {
    position: sticky;
    bottom: 0;
    background: var(--card);
    border-top: 1px solid var(--line);
    padding: 11px 0;
    margin-top: 12px;
  }
  .actions button {
    margin: 0;
    font-size: 15px;
    flex: 1;
  }
  .actions button.primary {
    flex: 2;
  }
  .red {
    background: #ffab97;
    color: #360e05;
  }
  .danger {
    color: #ffac98;
  }
  .balance {
    background: #0d1b28;
    padding: 10px 12px;
    margin: 12px 0 0;
    border-radius: 12px;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 12px;
  }
  .fields label {
    margin: 12px 0 0;
  }
  .fields input,
  .fields select {
    min-width: 0;
    padding: 9px;
  }
  .switches {
    gap: 3px;
    padding: 4px;
    background: #0b1723;
    border-radius: 12px;
    margin: 16px 0;
  }
  .switches button {
    background: transparent;
    min-height: 38px;
    font-size: 14px;
    padding: 6px;
    color: var(--muted);
    border-radius: 8px;
  }
  .switches button[aria-pressed="true"] {
    color: var(--blue);
    background: #1b3b52;
  }
  .periods button {
    padding: 2px;
    font-size: 13px;
  }
  .dose {
    display: grid;
    grid-template-columns: 26px repeat(4, minmax(0, 1fr));
    align-items: center;
    gap: 6px;
    text-align: center;
  }
  .dose span {
    font-size: 13px;
    color: var(--muted);
  }
  .dose b {
    font-size: 14px;
    text-align: left;
  }
  .dose input {
    scroll-margin-bottom: 90px;
    padding: 5px 0;
    min-height: 39px;
    text-align: center;
    margin: 0;
    border-radius: 8px;
    min-width: 0;
  }
  .check {
    grid-template-columns: minmax(0, 2.7fr) repeat(7, minmax(0, 1fr)) minmax(
        0,
        1.5fr
      );
  }
  .check small {
    font-size: 11px;
  }
  .note {
    display: block;
    border-left: 2px solid #ffc369;
    padding-left: 9px;
    font-size: 13px;
    color: #f6cb90;
    margin: 10px 0;
  }
  .optional {
    margin-top: 14px;
    font-size: 14px;
    color: var(--muted);
  }
  .optional summary {
    cursor: pointer;
    color: var(--blue);
    padding: 5px 0;
  }
  .inline {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .inline input {
    width: 19px;
    min-height: 19px;
    height: 19px;
    margin: 0;
    accent-color: var(--blue);
  }
  @media (max-width: 500px) {
    .date {
      font-size: 14px;
      gap: 6px;
    }
    .stock h2 {
      font-size: 17px;
    }
    .stock .chip {
      font-size: 13px;
    }
    .chip {
      padding: 8px;
    }
    .med {
      gap: 7px;
    }
    .med i {
      width: 29px;
      height: 31px;
    }
    .item {
      gap: 7px;
    }
    .periods button {
      font-size: 11px;
      min-width: 0;
    }
    .check {
      font-size: 12px;
    }
    dialog {
      padding: 16px 12px 0;
    }
    .actions button {
      font-size: 14px;
      padding: 9px 5px;
    }
    .fields {
      gap: 0 8px;
    }
    .fields label {
      font-size: 13px;
    }
    .dose {
      gap: 4px;
    }
    .dose span {
      font-size: 12px;
    }
    .dose input {
      min-height: 41px;
    }
  }
  @media (max-width: 365px) {
    .date svg,
    .med i {
      display: none;
    }
    .topline {
      gap: 4px;
    }
    .date {
      font-size: 13px;
    }
    .fields label,
    .periods button {
      font-size: 11px;
    }
    .periods {
      gap: 0;
    }
    .periods button {
      font-size: 10px;
    }
    .dose span {
      font-size: 11px;
    }
    .actions button {
      font-size: 13px;
    }
  }
  .profiles {
    margin: 0 0 16px;
    max-width: 330px;
    background: #132230;
  }
  .profiles button[aria-pressed="true"] {
    background: #21435c;
  }
  .review,
  .import {
    background: #142637;
    padding: 14px 16px;
    border: 1px solid #274661;
    border-radius: 14px;
    margin-bottom: 16px;
  }
  .review strong {
    color: #ffd08c;
  }
  .review p,
  .import p {
    font-size: 14px;
    color: #c2d4e5;
    margin-top: 5px;
  }
  .import {
    max-width: 580px;
  }
  .import input {
    font-size: 14px;
  }
  .inline input {
    flex-shrink: 0;
  }
  .dose input:focus {
    border-color: var(--blue);
  }
  @media (max-width: 500px) {
    .profiles {
      max-width: none;
    }
  }
  .planlink {
    margin: 0 0 14px;
    background: #102637;
    border: 1px solid #2e5670;
    color: var(--blue);
  }
  .remind {
    margin: 14px 0;
  }
  .remind .item span {
    color: var(--amber);
    text-align: right;
    font-size: 13px;
  }
  .overview {
    display: grid;
    grid-template-columns: minmax(0, 2fr) repeat(4, minmax(0, 1fr));
    align-items: center;
    padding: 11px 0;
    gap: 4px;
    text-align: center;
    border-bottom: 1px solid var(--line);
    font-size: 14px;
  }
  .overview span:first-child {
    text-align: left;
  }
  .overview small {
    display: block;
  }
  .overview .wide {
    grid-column: 2/-1;
    color: var(--amber);
  }
  .overview .annot {
    grid-column: 1/-1;
    color: var(--muted);
    font-size: 13px;
    text-align: left;
  }
  .overview.head {
    position: sticky;
    top: -20px;
    background: var(--card);
    font-size: 12px;
    color: var(--muted);
  }
  .dates button {
    padding: 4px;
  }
  textarea {
    display: block;
    width: 100%;
    margin-top: 5px;
    border: 1px solid #43586b;
    background: #0b1723;
    color: white;
    line-height: 1.35;
    font-family: inherit;
    font-size: 16px;
    padding: 8px;
    resize: vertical;
    border-radius: 10px;
  }
  h2[tabindex] {
    outline: 0;
  }
  input[type="date"] {
    appearance: none;
    height: 46px;
  }
  @media (max-width: 500px) {
    .overview {
      font-size: 12px;
      gap: 1px;
    }
    .overview.head {
      font-size: 10px;
      top: -16px;
    }
    .dates button {
      min-width: 0;
    }
    .dose {
      grid-template-columns: 22px repeat(4, minmax(0, 1fr));
    }
  }
  .navigation,
  .navbuttons,
  .datebutton {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .navigation {
    justify-content: space-between;
    margin-bottom: 20px;
    align-items: end;
  }
  .navigation .picker {
    flex: 1;
    max-width: 380px;
    color: var(--muted);
    font-size: 13px;
    margin: 0;
  }
  .picker select {
    border-color: #355469;
    background: var(--card);
    font-weight: 650;
  }
  .navbuttons button {
    min-height: 44px;
  }
  .toolbar .notify {
    margin-left: auto;
  }
  .importcheck,
  .datebutton {
    justify-content: space-between;
    text-align: left;
    width: auto;
  }
  .datebutton {
    padding: 0;
    background: transparent;
    font-size: 16px;
  }
  .datebutton svg:first-child {
    color: var(--blue);
  }
  .datebutton svg:last-child {
    width: 15px;
    color: var(--muted);
  }
  .datebutton small,
  .importcheck small {
    display: block;
    color: var(--muted);
    font-size: 13px;
    font-weight: 400;
  }
  .importcheck {
    width: 100%;
    margin-bottom: 20px;
    font-size: 15px;
    background: #28241e;
    border-color: #664d2c;
    color: var(--amber);
  }
  .importcheck small {
    color: #edd4ae;
    margin-top: 3px;
  }
  .stock input[type="search"] {
    margin: 0 0 12px;
    font-size: 14px;
    min-height: 40px;
  }
  .stockhint {
    margin: 8px 2px 0;
  }
  .start {
    margin: 48px auto;
    text-align: center;
    padding: 36px 22px;
    max-width: 450px;
  }
  .start svg {
    color: var(--blue);
    width: 38px;
    height: 38px;
    margin-bottom: 12px;
  }
  .start p {
    color: var(--muted);
    margin: 10px 0 20px;
  }
  .start .primary {
    margin: 0;
  }
  dialog h3 {
    margin-top: 24px;
    font-size: 17px;
  }
  dialog input[type="time"] {
    appearance: none;
    height: 46px;
  }
  dialog .actions {
    z-index: 2;
  }
  .item .med > span {
    min-width: 0;
    text-align: left;
  }
  .stock .item .amount {
    max-width: 40%;
    flex-shrink: 1;
  }
  .actions button {
    min-width: 0;
  }
  @media (max-width: 820px) {
    .navigation {
      align-items: stretch;
      flex-direction: column;
      gap: 8px;
    }
    .navigation .picker {
      max-width: none;
    }
    .navbuttons {
      gap: 6px;
    }
    .navbuttons button {
      flex: 1;
      min-width: 0;
      padding: 6px;
      font-size: 13px;
    }
    .navbuttons button:last-child {
      flex: 1.2;
    }
    .datebutton {
      font-size: 14px;
    }
    .datebutton svg:last-child {
      display: none;
    }
    .datebutton small {
      font-size: 12px;
    }
    .importcheck {
      padding: 12px;
    }
    .stock input[type="search"] {
      font-size: 16px;
    }
  }
  @media (max-width: 390px) {
    .navbuttons svg,
    .datebutton svg {
      display: none;
    }
    .navbuttons button {
      font-size: 12px;
    }
    .datebutton {
      font-size: 13px;
    }
    .topline .chip {
      font-size: 13px;
    }
  }
  h1 {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  h1 svg {
    color: var(--blue);
  }
  .person,
  .person i,
  nav,
  .stats {
    display: flex;
    align-items: center;
  }
  .person {
    min-width: 0;
    gap: 13px;
    width: min(410px, 70%);
  }
  .person img,
  .person i {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    flex: none;
  }
  .person i {
    background: #20495c;
    color: #8fddff;
    font-size: 23px;
    font-weight: 700;
    font-style: normal;
    justify-content: center;
  }
  .navigation {
    align-items: center;
  }
  .navigation .picker {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .picker select {
    margin: 0;
    padding: 0 25px 0 0;
    border: none;
    background: transparent;
    font-size: 21px;
    min-height: 33px;
  }
  option {
    background: #102131;
  }
  nav {
    margin: 0 0 22px;
    gap: 6px;
    border-bottom: 1px solid var(--line);
  }
  nav button {
    color: var(--muted);
    gap: 8px;
    min-width: 0;
    font-size: 14px;
    background: none;
    border-radius: 0;
    padding: 15px 3px;
    border-bottom: 3px solid transparent;
  }
  nav [aria-current="page"] {
    color: var(--blue);
    border-color: var(--blue);
  }
  .stats {
    margin: 0 0 24px;
    gap: 12px;
  }
  .stat {
    flex-direction: column;
    align-items: start;
    gap: 5px;
    background: #132331;
    font-size: 14px;
    font-weight: 500;
    min-width: 0;
    color: var(--muted);
    padding: 14px 18px;
    border: 1px solid var(--line);
  }
  .stat b {
    font-size: 25px;
    line-height: 1.15;
    color: var(--blue);
  }
  .stat:nth-child(2) b,
  .stat:nth-child(4) b {
    color: var(--amber);
  }
  .stat:nth-child(3) b {
    color: var(--green);
  }
  .boxes article:only-child {
    grid-column: 1/-1;
  }
  .row,
  .entry,
  .layout > * {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .row > span:last-child {
    text-align: right;
  }
  .stock + .stock,
  .warn + .stock,
  .warn + .warn,
  .stock + .warn {
    margin-top: 16px;
  }
  .stock .row.item {
    justify-content: space-between;
  }
  .stock .row.item > span:first-child {
    text-align: left;
  }
  .entry p {
    color: var(--muted);
  }
  .dates {
    flex-wrap: wrap;
  }
  .dates button {
    flex: 1 0 11%;
    font-size: 12px;
  }
  .inline {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .inline input {
    width: 21px;
    height: 21px;
    min-height: auto;
    margin: 0;
    accent-color: var(--blue);
  }
  .dose {
    margin-top: 16px;
  }
  .dose input:disabled {
    opacity: 0.5;
  }
  details {
    margin: 15px 0;
  }
  .overview small {
    color: var(--muted);
  }
  label,
  button {
    overflow-wrap: anywhere;
  }
  .layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  }
  @media (max-width: 820px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }
    .navigation {
      flex-direction: row;
      align-items: center;
    }
    .person {
      flex: 1;
      gap: 8px;
    }
    .person i,
    .person img {
      width: 42px;
      height: 42px;
      font-size: 19px;
    }
    .picker select {
      font-size: 17px;
    }
    nav {
      gap: 0;
      margin: 0 -6px 16px;
    }
    nav button {
      flex-direction: column;
      font-size: 11px;
      gap: 6px;
      padding: 8px 0 10px;
    }
    .stats {
      gap: 5px;
      margin-bottom: 20px;
    }
    .stat {
      padding: 10px 3px;
      align-items: center;
      font-size: 11px;
      letter-spacing: -0.25px;
    }
    .stat b {
      font-size: 21px;
    }
    .stock .item .med {
      gap: 7px;
    }
    .stock .item .amount {
      font-size: 13px;
    }
  }
  @media (max-width: 450px) {
    nav button {
      font-size: clamp(9px, 2.4vw, 11px);
      letter-spacing: -0.18px;
    }
    .stat {
      font-size: clamp(9px, 2.65vw, 11px);
    }
    .dates button {
      flex-basis: 20%;
    }
    .dose span {
      font-size: 11px;
    }
  }
  .boxTile {
    display: block;
    color: inherit;
    text-align: left;
    background: #142331;
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 14px;
    min-width: 0;
  }
  .boxTile.next {
    background: linear-gradient(145deg, #17344d, #122334);
    border-color: #29587a;
  }
  .boxTile.done {
    background: #152e2b;
  }
  .currentPeriod {
    margin: -6px 0 12px;
  }
  #rotationPreview {
    white-space: pre-line;
  }
  .prepared {
    color: var(--blue);
  }
  main .primary + .prepared {
    margin: -15px 0 12px;
  }
  .boxTile.partial {
    background: #2b241c;
    border-color: #95632d;
  }
  .partial .status,
  .partial .case {
    color: var(--amber);
    border-color: #946a37;
    box-shadow: none;
  }
  .partial .case span:after {
    background: transparent;
  }
  .partial .case span.miss {
    background: #79472f;
    color: #ffcf80;
  }
  .partial .case span.miss:after {
    background: #ffbb65;
  }
  .boxTile h3 svg {
    color: var(--muted);
    width: 16px;
  }
  .boxes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
  .boxTile:only-child {
    grid-column: 1/-1;
  }
  .boxTile .case {
    gap: 1px;
  }
  .issue {
    margin-top: 16px;
  }
  .issue .item span {
    text-align: left;
  }
  @media (max-width: 480px) {
    .boxTile {
      padding: 10px;
    }
    .case span {
      font-size: 10px;
    }
    .boxTile .period,
    .boxTile .status {
      font-size: 13px;
    }
  }
  .languagePicker {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 14px;
    text-align: left;
  }
  .languagePicker select {
    margin: 0;
    width: auto;
    max-width: 100%;
  }
  .planRow {
    flex-wrap: wrap;
  }
  .planRow > span {
    flex: 1 1 110px;
    text-align: left;
  }
  .gapCalendar {
    position: sticky;
    top: -1px;
    z-index: 1;
    background: var(--card);
    padding: 1px 0;
  }
  .gapDays,
  .gapWeeks {
    display: grid;
    gap: 4px;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    margin: 12px 0;
  }
  .gapWeeks {
    grid-template-columns: repeat(auto-fit, minmax(60px, 1fr));
  }
  .gapWeeks button,
  .gapDays button {
    min-width: 0;
    padding: 6px 0;
    font-size: 13px;
    border-radius: 9px;
  }
  .gapDays button {
    flex-direction: column;
    gap: 2px;
    position: relative;
    min-height: 55px;
  }
  .gapDays small {
    font-size: 11px;
    font-weight: normal;
    white-space: nowrap;
  }
  .gapDays b {
    position: absolute;
    top: -7px;
    right: -2px;
    padding: 0 4px;
    border-radius: 10px;
    background: var(--amber);
    color: #382008;
    font-size: 11px;
  }
  .gapDays [aria-pressed="true"],
  .gapWeeks [aria-pressed="true"] {
    background: var(--blue);
    color: #042135;
  }
  dialog .gapTime {
    margin: 16px 0 6px;
    font-size: 14px;
    color: var(--blue);
  }
  .gapDose {
    margin-bottom: 5px;
    overflow: hidden;
    background: #10202f;
    border-radius: 12px;
  }
  .gapPick {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto 34px;
    text-align: left;
    padding: 7px 8px 7px 12px;
    font-size: 14px;
    background: transparent;
  }
  .gapPick:focus-visible {
    outline-offset: -3px;
  }
  .gapPick small,
  .gapPick span:nth-child(2) {
    display: block;
    font-size: 13px;
    font-weight: 400;
    color: var(--muted);
  }
  .gapPick small {
    color: var(--amber);
  }
  .gapPick b {
    text-align: center;
    font-size: 22px;
    border-radius: 9px;
    background: #254056;
    color: var(--blue);
    line-height: 34px;
  }
  .gapPick[aria-pressed="true"],
  .gapAmount {
    background: #372b20;
    color: var(--amber);
    border-radius: 0;
  }
  .gapPick[aria-pressed="true"] b {
    background: var(--amber);
    color: #342414;
  }
  .gapAmount {
    display: flex;
    align-items: center;
    gap: 12px;
    justify-content: space-between;
    padding: 0 8px 9px 12px;
    margin: 0;
    font-size: 13px;
  }
  .gapAmount input {
    width: 88px;
    min-height: 38px;
    padding: 6px 10px;
    margin: 0;
    text-align: right;
    font-size: 16px;
  }
`;
