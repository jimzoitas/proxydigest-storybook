import{j as a}from"./iframe-CI-6tmy7.js";import{C as c}from"./ConnectionStatusIndicator-DwBnPZi1.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DCMSDHgh.js";/* empty css                 */import"./overlay-anchored-DdnUuta6.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-rDh10kAs.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-P3LH08wZ.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTimeout-BOmxoF2O.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEe__0RY.js";import"./useBaseUiId-JGpKzFHW.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";import"./as-child-button-ezpW-KAG.js";import"./overlay-events-XUxaImlh.js";/* empty css                            */import"./PopoverPopup-UFOU-4wa.js";import"./useButton-Ryu_4Gie.js";import"./useTriggerFocusGuards-DV55Lk0j.js";import"./useOpenInteractionType-DO7rUzhQ.js";import"./useValueChanged-DiHdu5Cc.js";import"./inertValue-CkrmCX4h.js";import"./useTriggerSwitchTransition-BIUIJzc5.js";import"./useAnchoredPopupScrollLock-CafLc3Xi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ztlkMoof.js";import"./PreviewCardPopup-DPJzxsXJ.js";import"./use-group-length-FIqRZQxp.js";import"./Typography-DxTrQJjZ.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
