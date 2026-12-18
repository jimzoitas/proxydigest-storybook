import{j as a}from"./iframe-CXnYhzz-.js";import{C as c}from"./ConnectionStatusIndicator-vWS7OpeB.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-Cns0moP2.js";/* empty css                 */import"./overlay-anchored-CNHmLH8b.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BHSgueMH.js";import"./useRender-C2galfSA.js";import"./useRenderElement-Dr5eVdm1.js";import"./TooltipProvider-DfCIxUwc.js";import"./ReactStore-Lb_2LgTF.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeAuPcXp.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./useAnimationFrame-C65UwOjl.js";import"./useOnMount-ChrU6pbd.js";import"./useTimeout-Cm_JTzde.js";import"./useTransitionStatus-DCO4wjXq.js";import"./store-Di4aUFHs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CTPp68Ji.js";import"./useBaseUiId-CwdNTltm.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";import"./as-child-button-Y-tSewCi.js";import"./overlay-events-tjfmcksQ.js";/* empty css                            */import"./PopoverPopup-B0O2_HF3.js";import"./useButton-BkTd7prG.js";import"./useTriggerFocusGuards-jRsG18VH.js";import"./useOpenInteractionType-srpQxkY6.js";import"./useValueChanged-Cx0bcIEQ.js";import"./inertValue-y9d9UcLJ.js";import"./useTriggerSwitchTransition-BLmzNrKC.js";import"./useAnchoredPopupScrollLock-DeKl3dJ3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DUUBlrte.js";import"./PreviewCardPopup-Du-K0j3v.js";import"./use-group-length-DtO7fGJA.js";import"./Typography-DmJH6Zfg.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
