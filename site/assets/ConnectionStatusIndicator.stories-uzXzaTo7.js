import{j as a}from"./iframe-5QSDXv4I.js";import{C as c}from"./ConnectionStatusIndicator-CFPwvuQl.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DBcfeD8m.js";/* empty css                 */import"./overlay-anchored-WhH_4kCi.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-BWY0TfhF.js";import"./useRender-K7g8eDsE.js";import"./useRenderElement-BSKaawJZ.js";import"./TooltipProvider-CzNRARRS.js";import"./ReactStore-CG0Y7ktm.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C0VYfhX_.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BqwbDGdv.js";import"./with-selector-C2UiKt2V.js";import"./FloatingRootStore-CzTdHmu1.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./useAnimationFrame-S99RLuN1.js";import"./useOnMount-BnGMAJpP.js";import"./useTimeout-DX0UUkDV.js";import"./useTransitionStatus-BCFY-7cj.js";import"./store-Df40xXOE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BqOXz-Sd.js";import"./useBaseUiId-CneiHNAg.js";import"./safePolygon-DFt0-jeU.js";import"./useFocus-Cx3IuI7G.js";import"./usePopupHandleStore-BWFh4yVz.js";import"./FloatingPortalLite-DjvnnKzY.js";import"./usePositioner-Clise7ZY.js";import"./DirectionContext-D9IJpZG1.js";import"./as-child-button-Bgl0-RNo.js";import"./overlay-events-CMb4Guca.js";/* empty css                            */import"./PopoverPopup-DxpmreOk.js";import"./useButton-DGuC7t7a.js";import"./useTriggerFocusGuards-mDDtbcAp.js";import"./useOpenInteractionType-BDkGZGjB.js";import"./useValueChanged-HO2m8Cb4.js";import"./inertValue-2HIy9nI7.js";import"./useTriggerSwitchTransition-A2Y0Clku.js";import"./useAnchoredPopupScrollLock-DTax4CJX.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BlorhNqh.js";import"./PreviewCardPopup-C15F6Qtw.js";import"./use-group-length-CA0dKVMe.js";import"./Typography-D7vHs3Bf.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const ut=["Playground","Stable","Disconnected","Offline"];export{n as Disconnected,r as Offline,e as Playground,o as Stable,ut as __namedExportsOrder,ht as default};
