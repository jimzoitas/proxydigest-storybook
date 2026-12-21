import{j as a}from"./iframe-BljgErXe.js";import{C as c}from"./ConnectionStatusIndicator-DR6PKE6-.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DCmr5gLo.js";/* empty css                 */import"./overlay-anchored-BmuJBY3a.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-m8fhusil.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./TooltipProvider-ChHIYx_k.js";import"./ReactStore-CjnB_4Kj.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dh5QZP53.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./useAnimationFrame-CfElf1XU.js";import"./useOnMount-MLAoHHzd.js";import"./useTimeout-cNe1pqXy.js";import"./useTransitionStatus-cf5iI7CY.js";import"./store-7SyPH1je.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CsMSaZDi.js";import"./useBaseUiId-oDVhQ6R-.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";import"./as-child-button-BkZP1O3P.js";import"./overlay-events-Dy8mSE4v.js";/* empty css                            */import"./PopoverPopup-BAVXDrTh.js";import"./useButton-cA-lhAxu.js";import"./useTriggerFocusGuards-C4IhRiFS.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./useValueChanged-CiGSsfEr.js";import"./inertValue-Do5_Jgz2.js";import"./useTriggerSwitchTransition-BlJPVkUv.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dk-kOt5D.js";import"./PreviewCardPopup-szYxXT8K.js";import"./use-group-length-DieNwlPN.js";import"./Typography-DOGDBvrC.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
