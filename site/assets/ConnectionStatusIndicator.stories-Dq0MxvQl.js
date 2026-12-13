import{j as a}from"./iframe-BQpxr49o.js";import{C as c}from"./ConnectionStatusIndicator-FVEbMydO.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DI_ONk_Y.js";/* empty css                 */import"./overlay-anchored-SoBgcUtU.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-CtSD9xVU.js";import"./useRender-DaK0umcY.js";import"./useRenderElement-CR1FRuun.js";import"./TooltipProvider-dNzwWWEL.js";import"./ReactStore-pqVe6fJ4.js";import"./index-GPjCnkd9.js";import"./index-BUIe47ws.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cuv2eeAY.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DwXbNdlV.js";import"./with-selector-ZcYRoM16.js";import"./FloatingRootStore-7GC8ioL4.js";import"./useOpenChangeComplete-BbNaFqvI.js";import"./useAnimationFrame-Bwn8G4cP.js";import"./useOnMount-BEHiY3pJ.js";import"./useTimeout-DOKH_fmL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMV_xxWb.js";import"./store-D7jAM58Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BZac4THa.js";import"./useBaseUiId-DtZt8nCm.js";import"./safePolygon-BJbU7VUA.js";import"./useFocus-B1-PGAh5.js";import"./usePopupHandleStore-B6npFnHp.js";import"./FloatingPortalLite-HSRcWfo0.js";import"./usePositioner-CTD_pN-c.js";import"./DirectionContext-C53xaM4t.js";import"./as-child-button-Q_zuwrSq.js";import"./overlay-events-BTUDw4SH.js";/* empty css                            */import"./PopoverPopup-Beros-av.js";import"./useButton-BrlNOgvD.js";import"./useTriggerFocusGuards-D8SVheUS.js";import"./useOpenInteractionType-DCTEEIi8.js";import"./useValueChanged-BkoXI2aI.js";import"./inertValue-Dtp3_eQD.js";import"./useTriggerSwitchTransition-C64HU9qf.js";import"./useAnchoredPopupScrollLock-DlkwL_EQ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Mr0kmOPe.js";import"./PreviewCardPopup-gmjJQsE_.js";import"./use-group-length-CEsSwCjs.js";import"./Typography-BRmoqElf.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
