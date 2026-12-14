import{j as a}from"./iframe-B0dnxg95.js";import{C as c}from"./ConnectionStatusIndicator-BLqEdasp.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CvBHwC9u.js";/* empty css                 */import"./overlay-anchored-_7bkznzq.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./useRenderElement-Bb3Qg_j3.js";import"./TooltipProvider-BacZPPfD.js";import"./ReactStore-wKQq4lmZ.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BC1bOfl3.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useAnimationFrame-Cog-6ru2.js";import"./useOnMount-CcKmkGRr.js";import"./useTimeout-CNDi_50O.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMaEG2l5.js";import"./store-DWolEDNL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-bldhe-WH.js";import"./useBaseUiId-DjidA0ov.js";import"./safePolygon-Da-1fpXQ.js";import"./useFocus-jHgCngTI.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./FloatingPortalLite-CJ67jbYD.js";import"./usePositioner-BTLGjbJl.js";import"./DirectionContext-Jsf1sgwQ.js";import"./as-child-button-p-UcbVE6.js";import"./overlay-events-BVXS_hWy.js";/* empty css                            */import"./PopoverPopup-Z4xUOAim.js";import"./useButton-Djyzxebc.js";import"./useTriggerFocusGuards-Bp-V7DZO.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./useValueChanged-B6lujmvI.js";import"./inertValue-B4clGGSY.js";import"./useTriggerSwitchTransition-B1gI4X4v.js";import"./useAnchoredPopupScrollLock-qCuLuYiD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-U2Wp2pKe.js";import"./PreviewCardPopup-DabrEIT4.js";import"./use-group-length-B_8g1a2F.js";import"./Typography-2oWwokOi.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
