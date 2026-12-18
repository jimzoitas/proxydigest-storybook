import{j as a}from"./iframe-BsWaDHqt.js";import{C as c}from"./ConnectionStatusIndicator-kl4ty5uV.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DPp55mlx.js";/* empty css                 */import"./overlay-anchored-BE6CyFPT.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BVJbOfSe.js";import"./useRender-CK7ouiCC.js";import"./useRenderElement-CvKsBIkS.js";import"./TooltipProvider-DrVKTXAq.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuLMboct.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useAnimationFrame-Cho3v70D.js";import"./useOnMount-80rbhp9Y.js";import"./useTimeout-P-2zoOBN.js";import"./useTransitionStatus-D8NKz7cX.js";import"./store-CDd-jmt-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9f1SXAP.js";import"./useBaseUiId-DBUiQmlb.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./as-child-button-DEIPlSWz.js";import"./overlay-events-kHXsfohN.js";/* empty css                            */import"./PopoverPopup-BZEuB2eL.js";import"./useButton-CSbK7IT3.js";import"./useTriggerFocusGuards-BIVFRsnt.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./useValueChanged-Coqvi3_Q.js";import"./inertValue-luyojy8A.js";import"./useTriggerSwitchTransition-wNZG1PAF.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CxH35gsu.js";import"./PreviewCardPopup-BekGOHQL.js";import"./use-group-length-y44E6DHu.js";import"./Typography-C6Q3mWO8.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
