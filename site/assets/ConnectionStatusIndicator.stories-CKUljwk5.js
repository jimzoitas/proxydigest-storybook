import{j as a}from"./iframe-CxMNS0z3.js";import{C as c}from"./ConnectionStatusIndicator-Ds1e4lba.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-X9UKWQ-E.js";/* empty css                 */import"./overlay-anchored-Ba_1V9e-.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-BHO6e7tX.js";import"./useRender-CYjk-AYB.js";import"./useRenderElement-CgYAsuUV.js";import"./TooltipProvider-BR_qI9so.js";import"./ReactStore-DhIgWMua.js";import"./index-ChcImvTB.js";import"./index-Bngh0eIE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-qUYcxbDA.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D8oP--6Y.js";import"./with-selector-Gz6l-z8w.js";import"./FloatingRootStore-bM7EO3w8.js";import"./useOpenChangeComplete-BeeZAv_n.js";import"./useAnimationFrame-DXcfQs-b.js";import"./useOnMount-WXmU5W0J.js";import"./useTimeout-DMUjiaUI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CKY99hN-.js";import"./store-Dv-0Ud73.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BdGTOPDv.js";import"./useBaseUiId-8hmoI5rs.js";import"./safePolygon-DhurTLNN.js";import"./useFocus-K0-XQ60Z.js";import"./usePopupHandleStore-86xTFU0y.js";import"./FloatingPortalLite-cICV-_R-.js";import"./usePositioner-BZ-KSxyM.js";import"./DirectionContext-BI67QbEh.js";import"./as-child-button-BqGqYeNy.js";import"./overlay-events-DOmGMzdx.js";/* empty css                            */import"./PopoverPopup-Bcv8R_OS.js";import"./useButton-DGiXYbLq.js";import"./useTriggerFocusGuards-BbyHrLRU.js";import"./useOpenInteractionType-DiW4U81R.js";import"./useValueChanged-DP45LKBw.js";import"./inertValue-Cq6e9KXu.js";import"./useTriggerSwitchTransition-9Oi0HNY9.js";import"./useAnchoredPopupScrollLock-n2-Xu38f.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DMPz2yG4.js";import"./PreviewCardPopup-BAB5D6hB.js";import"./use-group-length-DuQJCjg9.js";import"./Typography-DIPC8HFj.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("Unstable Connection")).toBeVisible();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    health: "stable"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByText("Connected")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    health: "disconnected"
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    health: "offline"
  }
}`,...r.parameters?.docs?.source}}};const yt=["Playground","Stable","Disconnected","Offline"];export{n as Disconnected,r as Offline,e as Playground,o as Stable,yt as __namedExportsOrder,ut as default};
